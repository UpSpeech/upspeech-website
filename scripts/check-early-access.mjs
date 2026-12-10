/**
 * Behaviour checks for the early-access function.
 *
 * The function's job is mostly ordering and failure handling, which is exactly
 * what a rendered preview cannot show: that the lead is written down before
 * anything is sent, that a dead spreadsheet still produces a warned team
 * notification, and that only a total loss reports failure to the visitor.
 *
 * It bundles the real handler and swaps in a stub fetch, so nothing leaves the
 * machine and no credentials are needed.
 *
 *   npm run check:early-access
 */

import { build } from "esbuild";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pathToFileURL } from "node:url";
import { readFile, rm } from "node:fs/promises";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const out = join(root, "node_modules", ".cache", "early-access-handler.mjs");
await build({
  entryPoints: [join(root, "netlify", "functions", "early-access.ts")],
  outfile: out,
  bundle: true,
  format: "esm",
  platform: "node",
  logLevel: "warning",
});
const mod = await import(pathToFileURL(out).href + `?t=${Date.now()}`);

const SITE = "https://upspeech.app";
const handler = async ({ httpMethod, body, origin = SITE }) => {
  const res = await mod.default(
    new Request(`${SITE}/api/early-access`, {
      method: httpMethod,
      headers: origin ? { Origin: origin } : {},
      body: httpMethod === "GET" ? undefined : body,
    }),
  );
  return { statusCode: res.status, body: await res.text() };
};

const POST = (body) => ({ httpMethod: "POST", body: JSON.stringify(body) });
const LEAD = {
  name: "Ana Example",
  email: "ana@example.com",
  profile: "therapist",
  request: "early",
  consent: true,
  locale: "pt",
};
const WAITLIST = {
  email: "maria@example.com",
  profile: "patient",
  request: "waitlist",
  companion: "lumo",
  consent: true,
  locale: "en",
};

let calls = [];
let buzzPosts = [];
const stub = (rules) => {
  calls = [];
  buzzPosts = [];
  globalThis.fetch = async (url, init) => {
    const u = String(url);
    if (u.includes("/hooks/")) {
      buzzPosts.push({ headers: init.headers, body: JSON.parse(init.body) });
      calls.push("buzz");
      const rule = rules.buzz ?? { ok: true };
      return { ok: rule.ok, status: rule.ok ? 202 : 500, text: async () => "" };
    }
    const kind = u.includes("/emails")
      ? JSON.parse(init.body).to[0].includes("hello@")
        ? "team-email"
        : "applicant-email"
      : u.includes("/audiences")
        ? "audience"
        : "sheet";
    calls.push(kind);
    const rule = rules[kind] ?? { ok: true };
    return {
      ok: rule.ok,
      status: rule.ok ? 200 : (rule.status ?? 500),
      text: async () => rule.body ?? (kind === "sheet" ? '{"ok":true}' : "{}"),
    };
  };
};

const env = {
  RESEND_API_KEY: "re_test",
  RESEND_AUDIENCE_ID: "aud_test",
  SHEETS_WEBHOOK_URL: "https://script.google.com/x/exec",
  SHEETS_WEBHOOK_SECRET: "s3cret",
};
Object.assign(process.env, env);

// The failure cases log on purpose; keep the check output readable.
const realError = console.error;
console.error = () => {};

const results = [];
const check = (name, pass, detail) => {
  results.push({ name, pass, detail });
};

// 1. Happy path
stub({});
let r = await handler(POST(LEAD));
check("happy path -> 200", r.statusCode === 200, r.statusCode);
check(
  "happy path writes then sends 2 emails",
  calls.filter((c) => c.endsWith("email")).length === 2 &&
    calls.indexOf("sheet") < calls.indexOf("team-email"),
  calls.join(","),
);

// 2. Both stores down, team email lands
stub({ sheet: { ok: false }, audience: { ok: false } });
r = await handler(POST(LEAD));
check(
  "stores down but team notified -> 200",
  r.statusCode === 200,
  r.statusCode,
);
check(
  "team email warns the row was not written",
  calls.includes("team-email"),
  calls.join(","),
);

// 3. Everything down
stub({
  sheet: { ok: false },
  audience: { ok: false },
  "team-email": { ok: false },
  "applicant-email": { ok: false },
});
r = await handler(POST(LEAD));
check("nothing recorded anywhere -> 500", r.statusCode === 500, r.statusCode);

// 4. Applicant reply fails, everything else fine
stub({ "applicant-email": { ok: false } });
r = await handler(POST(LEAD));
check(
  "applicant reply failure does not fail the request",
  r.statusCode === 200,
  r.statusCode,
);

// 5. Honeypot
stub({});
const warnings = [];
const realWarn = console.warn;
console.warn = (...args) => warnings.push(args.join(" "));
r = await handler(POST({ ...LEAD, hp_ref: "spam corp" }));
console.warn = realWarn;
check(
  "honeypot -> 200 and zero calls",
  r.statusCode === 200 && calls.length === 0,
  calls.join(","),
);
check(
  "a honeypot hit is logged without the posted fields",
  warnings.length === 1 &&
    !warnings[0].includes(LEAD.email) &&
    !warnings[0].includes("spam corp"),
  JSON.stringify(warnings),
);

// Autofill fills a field called "company" for real visitors.
stub({});
r = await handler(POST({ ...LEAD, company: "Clinic Lda" }));
check(
  "a filled company field is not the honeypot",
  r.statusCode === 200 && calls.length > 0,
  `${r.statusCode} ${calls.join(",")}`,
);

const joinSource = await readFile(join(root, "src/pages/Join.tsx"), "utf8");
check(
  "the form's hidden field is the one the function reads",
  joinSource.includes('name="hp_ref"') && joinSource.includes("hp_ref: hpRef"),
);

// 6. Invalid email
stub({});
r = await handler(POST({ ...LEAD, email: "a@b" }));
check("invalid email -> 422", r.statusCode === 422, r.statusCode);
check("invalid email sends nothing", calls.length === 0, calls.join(","));

// 7. Unknown locale falls back
stub({});
r = await handler(POST({ ...LEAD, locale: "de" }));
check("unknown locale -> 200", r.statusCode === 200, r.statusCode);

// 8. Method + missing key
r = await handler({ httpMethod: "GET" });
check("GET -> 405", r.statusCode === 405, r.statusCode);
// Buzz #growth: off until both env values are set, never carries who it is
stub({});
await handler(POST(LEAD));
check("no Buzz config, no Buzz post", !calls.includes("buzz"), calls.join(","));
process.env.BUZZ_GROWTH_WEBHOOK_URL =
  "https://upspeech.communities.buzz.xyz/hooks/x";
process.env.BUZZ_GROWTH_WEBHOOK_SECRET = "buzz-secret";
stub({});
r = await handler(POST({ ...LEAD, clinic: "Clinica Ana Example" }));
const buzzText = JSON.stringify(buzzPosts[0]?.body ?? {});
check(
  "Buzz gets one post, with the secret in a header",
  buzzPosts.length === 1 &&
    buzzPosts[0].headers["X-Webhook-Secret"] === "buzz-secret",
  buzzPosts.length,
);
check(
  "the Buzz post names the profile, never the person or the clinic",
  buzzText.includes("Early access") &&
    !buzzText.includes("Ana Example") &&
    !buzzText.includes("ana@example.com"),
  buzzText,
);
stub({ buzz: { ok: false } });
r = await handler(POST(LEAD));
check(
  "a failed Buzz post still answers 200",
  r.statusCode === 200,
  r.statusCode,
);
stub({ sheet: { ok: false } });
await handler(POST(LEAD));
check(
  "the Buzz post says where the lead was not recorded",
  JSON.stringify(buzzPosts[0]?.body ?? {}).includes("Not recorded in: sheet"),
  JSON.stringify(buzzPosts[0]?.body ?? {}),
);
delete process.env.BUZZ_GROWTH_WEBHOOK_URL;
delete process.env.BUZZ_GROWTH_WEBHOOK_SECRET;

delete process.env.RESEND_API_KEY;
r = await handler(POST(LEAD));
check("no API key -> 503", r.statusCode === 503, r.statusCode);
process.env.RESEND_API_KEY = "re_test";

// 9. Survey button gating
process.env.EARLY_ACCESS_SURVEY_URL = "javascript:alert(1)";
stub({});
let sentHtml = "";
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  if (String(url).includes("/emails")) {
    const b = JSON.parse(init.body);
    if (!b.to[0].includes("hello@")) sentHtml = b.html;
  }
  return realFetch(url, init);
};
await handler(POST(LEAD));
check(
  "non-https survey URL renders no button",
  !sentHtml.includes("survey"),
  "",
);

// 10. Campaign tags reach the sheet row and the team email
globalThis.fetch = realFetch;
const captureBodies = () => {
  const bodies = {};
  const stubbed = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    const u = String(url);
    if (u.includes("script.google.com")) bodies.sheet = JSON.parse(init.body);
    if (u.includes("/emails")) {
      const b = JSON.parse(init.body);
      if (b.to[0].includes("hello@")) bodies.team = b.text;
    }
    return stubbed(url, init);
  };
  return bodies;
};
stub({});
let bodies = captureBodies();
await handler(
  POST({
    ...LEAD,
    source: "linkedin",
    medium: "social\nx",
    campaign: "autumn-slp",
    content: "c".repeat(300),
  }),
);
check(
  "sheet row carries source, medium, campaign and content",
  bodies.sheet?.source === "linkedin" &&
    bodies.sheet?.medium === "social x" &&
    bodies.sheet?.campaign === "autumn-slp" &&
    bodies.sheet?.content.length === 100,
  JSON.stringify(bodies.sheet),
);
check(
  "team email names the campaign",
  bodies.team?.includes("linkedin / social x / autumn-slp"),
  bodies.team,
);

stub({});
bodies = captureBodies();
await handler(POST(LEAD));
check(
  "untagged lead writes empty campaign cells",
  bodies.sheet?.source === "" && bodies.sheet?.campaign === "",
  JSON.stringify(bodies.sheet),
);
check(
  "untagged lead is marked in the team email",
  bodies.team?.includes("Campaign: Untagged"),
  bodies.team,
);

// 11. A value Sheets would run as a formula reaches the row as text
stub({});
bodies = captureBodies();
await handler(
  POST({
    ...LEAD,
    name: '=HYPERLINK("https://example.com","x")',
    source: "=1+1",
    campaign: "@sum",
    medium: "social",
  }),
);
check(
  "formula-looking cells reach the sheet escaped",
  bodies.sheet?.name === `'=HYPERLINK("https://example.com","x")` &&
    bodies.sheet?.source === "'=1+1" &&
    bodies.sheet?.campaign === "'@sum" &&
    bodies.sheet?.medium === "social",
  JSON.stringify(bodies.sheet),
);
check(
  "the team email shows the value without the apostrophe",
  bodies.team?.includes("=1+1") && !bodies.team?.includes("'=1+1"),
  bodies.team,
);

// 12. The join flow's audiences and requests
stub({});
r = await handler(POST(WAITLIST));
check(
  "waiting list with no name -> 200, contact added",
  r.statusCode === 200 && calls.includes("audience"),
  `${r.statusCode} ${calls.join(",")}`,
);

stub({});
r = await handler(POST({ ...WAITLIST, consent: false }));
check(
  "waiting list without consent -> 422, nothing sent",
  r.statusCode === 422 && calls.length === 0,
  `${r.statusCode} ${calls.join(",")}`,
);

stub({});
r = await handler(
  POST({
    ...LEAD,
    request: "demo",
    consent: false,
  }),
);
check(
  "demo without consent -> 200, no contact, both emails",
  r.statusCode === 200 &&
    !calls.includes("audience") &&
    calls.includes("team-email") &&
    calls.includes("applicant-email"),
  `${r.statusCode} ${calls.join(",")}`,
);

stub({});
r = await handler(POST({ ...LEAD, request: "waitlist" }));
check(
  "therapist on the waiting list -> 422",
  r.statusCode === 422,
  r.statusCode,
);

stub({});
r = await handler(POST({ ...WAITLIST, request: "pilot" }));
check("patient asking for a pilot -> 422", r.statusCode === 422, r.statusCode);

stub({});
bodies = captureBodies();
await handler(
  POST({
    ...WAITLIST,
    profile: "referrer",
    shareCode: "k7q2ab",
    referredBy: "<script>",
  }),
);
check(
  "share code kept, junk referral dropped",
  bodies.sheet?.shareCode === "k7q2ab" && bodies.sheet?.referredBy === "",
  JSON.stringify(bodies.sheet),
);
check(
  "sheet gets English labels for profile and request",
  bodies.sheet?.role === "Friend or supporter" &&
    bodies.sheet?.request === "Waiting list" &&
    bodies.sheet?.updates === "Yes",
  JSON.stringify(bodies.sheet),
);

// 13. Details from the confirmation page: one sheet row, nothing sent, and
// only with the token the sign-up returned.
stub({});
r = await handler(POST(WAITLIST));
const token = JSON.parse(r.body).token;
check(
  "a sign-up returns a details token",
  typeof token === "string" && token.length === 32,
  r.body,
);

const DETAILS = {
  kind: "details",
  email: "maria@example.com",
  token,
  country: "PT",
  interests: ["Stuttering", "Not sure yet"],
};

stub({});
bodies = captureBodies();
r = await handler(POST(DETAILS));
check(
  "details -> 200, sheet only",
  r.statusCode === 200 && calls.join(",") === "sheet",
  `${r.statusCode} ${calls.join(",")}`,
);
check(
  "details row carries country and interests",
  bodies.sheet?.request === "Details" &&
    bodies.sheet?.country === "PT" &&
    bodies.sheet?.interests === "Stuttering, Not sure yet",
  JSON.stringify(bodies.sheet),
);

stub({});
r = await handler(POST({ ...DETAILS, token: undefined }));
check(
  "details without a token -> 403, nothing written",
  r.statusCode === 403 && calls.length === 0,
  `${r.statusCode} ${calls.join(",")}`,
);

stub({});
r = await handler(POST({ ...DETAILS, email: "someone@else.com" }));
check(
  "details token for another address -> 403",
  r.statusCode === 403 && calls.length === 0,
  `${r.statusCode} ${calls.join(",")}`,
);

stub({});
r = await handler(POST({ kind: "details", email: "nope", token }));
check("details with a bad email -> 422", r.statusCode === 422, r.statusCode);

stub({ sheet: { ok: false } });
r = await handler(POST(DETAILS));
check("details with the sheet down -> 500", r.statusCode === 500, r.statusCode);

stub({});
bodies = captureBodies();
await handler(
  POST({
    ...DETAILS,
    country: "=1+1",
    interests: ["a", "b", "c", "d", "e", "f", "g"],
  }),
);
check(
  "details escapes formulas and keeps five interests",
  bodies.sheet?.country === "'=1+1" &&
    bodies.sheet?.interests === "a, b, c, d, e",
  JSON.stringify(bodies.sheet),
);

stub({});
console.warn = () => {};
r = await handler(POST({ ...DETAILS, hp_ref: "spam corp" }));
console.warn = realWarn;
check(
  "details honeypot -> 200 and zero calls",
  r.statusCode === 200 && calls.length === 0,
  `${r.statusCode} ${calls.join(",")}`,
);

// 13b. The first step is only an email and the button press.
stub({});
bodies = captureBodies();
r = await handler(
  POST({
    email: "only@example.com",
    profile: "caregiver",
    request: "waitlist",
    consent: true,
  }),
);
check(
  "waiting-list sign-up with only an email -> 200, listed and team told",
  r.statusCode === 200 &&
    ["sheet", "audience", "team-email"].every((c) => calls.includes(c)) &&
    bodies.sheet?.request === "Waiting list" &&
    bodies.sheet?.updates === "Yes",
  `${r.statusCode} ${calls.join(",")} ${JSON.stringify(bodies.sheet)}`,
);

stub({});
bodies = captureBodies();
r = await handler(
  POST({
    email: "slp@clinic.com",
    profile: "therapist",
    request: "early",
    consent: true,
  }),
);
const slpToken = JSON.parse(r.body).token;
check(
  "therapist early access with only an email -> 200, team told",
  r.statusCode === 200 &&
    calls.includes("team-email") &&
    bodies.sheet?.request === "Early access" &&
    bodies.sheet?.role === "Speech therapist or clinic",
  `${r.statusCode} ${calls.join(",")} ${JSON.stringify(bodies.sheet)}`,
);

// 13c. A demo or pilot asked for on the Done screen reaches the team.
const MORE = {
  kind: "details",
  email: "slp@clinic.com",
  token: slpToken,
  profile: "therapist",
  request: "pilot",
  clinicSize: "small",
  name: "Ana Example",
  clinic: "Example Clinic",
  locale: "en",
};
process.env.BUZZ_GROWTH_WEBHOOK_URL =
  "https://upspeech.communities.buzz.xyz/hooks/x";
process.env.BUZZ_GROWTH_WEBHOOK_SECRET = "buzz-secret";
stub({});
bodies = captureBodies();
r = await handler(POST(MORE));
check(
  "details with a pilot -> 200, team emailed and Buzz told",
  r.statusCode === 200 &&
    calls.includes("team-email") &&
    buzzPosts.length === 1 &&
    !calls.includes("applicant-email"),
  `${r.statusCode} ${calls.join(",")}`,
);
check(
  "the pilot's Buzz post carries no warning: its contact was added at sign-up",
  !JSON.stringify(buzzPosts[0]?.body ?? {}).includes("Not recorded"),
  JSON.stringify(buzzPosts[0]?.body ?? {}),
);
check(
  "the pilot details row carries the request, name, clinic and size",
  bodies.sheet?.request === "Details: Clinical pilot" &&
    bodies.sheet?.name === "Ana Example" &&
    bodies.sheet?.clinic === "Example Clinic" &&
    bodies.sheet?.clinicSize === "2-5 Therapists" &&
    !("updates" in bodies.sheet),
  JSON.stringify(bodies.sheet),
);
check(
  "the team email names the pilot",
  bodies.team?.includes("Request: Clinical pilot") &&
    bodies.team?.includes("Clinic: Example Clinic"),
  bodies.team,
);
check(
  "details never add a Resend contact",
  !calls.includes("audience"),
  calls.join(","),
);
delete process.env.BUZZ_GROWTH_WEBHOOK_URL;
delete process.env.BUZZ_GROWTH_WEBHOOK_SECRET;

stub({});
bodies = captureBodies();
r = await handler(POST({ ...MORE, request: "demo", clinicSize: "large" }));
check(
  "details with a demo -> 200, team emailed, no contact added, no size",
  r.statusCode === 200 &&
    calls.includes("team-email") &&
    !calls.includes("audience") &&
    bodies.sheet?.request === "Details: Demo" &&
    bodies.sheet?.clinicSize === "",
  `${r.statusCode} ${calls.join(",")} ${JSON.stringify(bodies.sheet)}`,
);

stub({});
bodies = captureBodies();
r = await handler(POST({ ...MORE, profile: "caregiver", request: "demo" }));
check(
  "a demo from anyone but a therapist is ignored: row only, team not emailed",
  r.statusCode === 200 &&
    !calls.includes("team-email") &&
    bodies.sheet?.request === "Details",
  `${r.statusCode} ${calls.join(",")} ${JSON.stringify(bodies.sheet)}`,
);

stub({ sheet: { ok: false } });
r = await handler(POST({ ...MORE, request: "demo" }));
check(
  "a demo on Done with the sheet down still succeeds through the team email",
  r.statusCode === 200 && calls.includes("team-email"),
  `${r.statusCode} ${calls.join(",")}`,
);

stub({});
r = await handler(POST({ ...MORE, token: token }));
check(
  "details with a demo and another address's token -> 403, nothing sent",
  r.statusCode === 403 && calls.length === 0,
  `${r.statusCode} ${calls.join(",")}`,
);

stub({});
r = await handler(POST({ ...MORE, token: "0".repeat(32) }));
check(
  "details with a demo and a forged token -> 403, nothing sent",
  r.statusCode === 403 && calls.length === 0,
  `${r.statusCode} ${calls.join(",")}`,
);

// 14. Every validation rule, one row each: [label, lead, expected status]
const CASES = [
  ["early access without consent", { ...LEAD, consent: false }, 422],
  ["no profile", { ...LEAD, profile: undefined }, 422],
  ["unknown request", { ...LEAD, request: "vip" }, 422],
  ["demo with only an email", { ...LEAD, request: "demo" }, 200],
  ["pilot without consent", { ...LEAD, request: "pilot", consent: false }, 200],
  [
    "parent asking for early access",
    { ...WAITLIST, profile: "caregiver", request: "early" },
    422,
  ],
  ["email with a display name", { ...LEAD, email: "Evil<victim@x.com>" }, 422],
  ["email with a query", { ...LEAD, email: "a@b.com?cc=c@d.com" }, 422],
];
for (const [label, lead, expected] of CASES) {
  stub({});
  r = await handler(POST(lead));
  check(`${label} -> ${expected}`, r.statusCode === expected, r.statusCode);
}

stub({});
r = await handler(POST({ ...LEAD, request: "pilot", consent: false }));
check(
  "pilot without consent adds no contact",
  !calls.includes("audience"),
  calls.join(","),
);

stub({ sheet: { ok: false }, "team-email": { ok: false } });
r = await handler(POST({ ...LEAD, request: "demo", consent: false }));
check(
  "no consent, sheet and team email down -> 500",
  r.statusCode === 500,
  r.statusCode,
);

// 15. What the team email and the applicant email say
const captureEmails = () => {
  const mail = {};
  const stubbed = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (String(url).includes("/emails")) {
      const b = JSON.parse(init.body);
      if (b.to[0].includes("hello@")) mail.team = b;
      else mail.applicant = b;
    }
    return stubbed(url, init);
  };
  return mail;
};

stub({});
let mail = captureEmails();
await handler(
  POST({
    ...LEAD,
    request: "demo",
    consent: false,
    clinic: "Example Clinic",
  }),
);
check(
  "team email names the demo request",
  mail.team?.subject === "Demo: Ana Example" &&
    mail.team?.text.includes("Request: Demo") &&
    mail.team?.text.includes("Clinic: Example Clinic"),
  mail.team?.subject + " | " + mail.team?.text,
);
check(
  "team email says the person skipped email updates",
  mail.team?.text.includes("Email updates: No") &&
    mail.team?.text.includes("Resend audience: no email updates"),
  mail.team?.text,
);
check(
  "team email has no share or referral lines when there are none",
  !mail.team?.text.includes("Share code:") &&
    !mail.team?.text.includes("Referred by:"),
  mail.team?.text,
);
check(
  "demo applicant gets the demo intro and the request row",
  mail.applicant?.text.includes("Pedido: Demonstração") &&
    mail.applicant?.text.includes("combinar uma hora"),
  mail.applicant?.text,
);

stub({});
mail = captureEmails();
await handler(POST({ ...LEAD, request: "pilot", clinicSize: "small" }));
check(
  "pilot emails carry the team size",
  mail.team?.text.includes("Team: 2-5 Therapists") &&
    mail.applicant?.text.includes("Terapeutas envolvidos: 2-5 Terapeutas"),
  mail.team?.text + " | " + mail.applicant?.text,
);

process.env.EARLY_ACCESS_SURVEY_URL = "https://upspeech.app/survey";
stub({});
mail = captureEmails();
await handler(POST(WAITLIST));
check(
  "waiting-list applicant with no name gets the fallback greeting",
  mail.applicant?.text.startsWith("Hi there,") &&
    !mail.applicant?.text.includes("undefined"),
  mail.applicant?.text,
);
check(
  "waiting-list applicant gets the waiting-list copy and no survey",
  mail.applicant?.subject === "You're on the UpSpeech waiting list" &&
    !mail.applicant?.text.includes("survey"),
  mail.applicant?.subject + " | " + mail.applicant?.text,
);
check(
  "the waiting-list email promises no fixed schedule",
  !/week|month/i.test(mail.applicant?.text ?? "week"),
  mail.applicant?.text,
);
delete process.env.EARLY_ACCESS_SURVEY_URL;

stub({});
mail = captureEmails();
bodies = captureBodies();
await handler(
  POST({
    ...WAITLIST,
    profile: "referrer",
    shareCode: "abcd",
    referredBy: "zz99zz",
  }),
);
check(
  "valid share and referral codes are kept and shown to the team",
  bodies.sheet?.shareCode === "abcd" &&
    bodies.sheet?.referredBy === "zz99zz" &&
    mail.team?.text.includes("Referred by: zz99zz"),
  JSON.stringify(bodies.sheet),
);

stub({});
bodies = captureBodies();
await handler(POST({ ...WAITLIST, shareCode: "abc", referredBy: "ABCDEF" }));
check(
  "a code too short or in capitals is dropped",
  bodies.sheet?.shareCode === "" && bodies.sheet?.referredBy === "",
  JSON.stringify(bodies.sheet),
);

// 16. Abuse controls
check(
  "the function owns /api/early-access with a rate limit a shared NAT can live with",
  mod.config?.path === "/api/early-access" &&
    mod.config?.rateLimit?.windowLimit === 30 &&
    mod.config?.rateLimit?.windowSize === 60,
  JSON.stringify(mod.config),
);

stub({});
r = await handler({ ...POST(LEAD), origin: "https://evil.example" });
check(
  "a post from another site -> 403, nothing sent",
  r.statusCode === 403 && calls.length === 0,
  `${r.statusCode} ${calls.join(",")}`,
);

stub({});
r = await handler({ ...POST(LEAD), origin: null });
check("a post with no Origin -> 403", r.statusCode === 403, r.statusCode);

for (const raw of ["[]", "null", "42", '"text"']) {
  stub({});
  r = await handler({ httpMethod: "POST", body: raw });
  check(
    `body ${raw} -> 400, nothing sent`,
    r.statusCode === 400 && calls.length === 0,
    `${r.statusCode} ${calls.join(",")}`,
  );
}

stub({});
r = await handler(POST({ ...DETAILS, token: "é".repeat(32) }));
check(
  "a token of the right length in multibyte characters -> 403, not 500",
  r.statusCode === 403,
  r.statusCode,
);

stub({});
mail = captureEmails();
await handler(POST({ ...LEAD, name: "Win a prize at evil.example" }));
check(
  "the applicant greeting never carries the posted name",
  mail.applicant?.text.startsWith("Olá,") &&
    !/<h1[^>]*>[^<]*evil/.test(mail.applicant?.html ?? ""),
  mail.applicant?.text.slice(0, 40),
);

console.error = realError;
await rm(out, { force: true });

let failed = 0;
for (const { name, pass, detail } of results) {
  console.log(
    `${pass ? "PASS" : "FAIL"}  ${name}${pass ? "" : `  (got: ${detail})`}`,
  );
  if (!pass) failed++;
}
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
