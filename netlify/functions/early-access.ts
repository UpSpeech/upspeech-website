/**
 * Early-access form handler.
 *
 * Order matters here. The lead is written to its stores first, then the team
 * notification goes out carrying the result of those writes, and only then the
 * applicant confirmation. That way a Resend outage cannot lose a lead, and a
 * bounced applicant address cannot fail a submission we already recorded.
 *
 * The Resend key lives only in the Netlify env, never in the bundle.
 */

import { createHmac, timingSafeEqual } from "node:crypto";
import type { Config } from "@netlify/functions";
import { oneLine, isSafeHttpsUrl } from "../lib/text";
import {
  applicantCopy,
  isEmailLocale,
  DEFAULT_EMAIL_LOCALE,
} from "../lib/copy";
import {
  applicantEmail,
  teamEmail,
  type Lead,
  type RenderedEmail,
} from "../lib/email-template";
import {
  CLINIC_SIZES,
  COMPANIONS,
  EMAIL_PATTERN,
  PROFILES,
  REQUESTS,
  SHARE_CODE,
} from "../../src/lib/join-contract";
import {
  appendLeadToSheet,
  appendDetailsToSheet,
  addResendContact,
} from "../lib/leads";
import { postLeadToBuzz } from "../lib/buzz";

const FROM = "UpSpeech <hello@upspeech.app>"; // must be a Resend-verified sender
const TEAM_TO = "hello@upspeech.app";
const SEND_TIMEOUT_MS = 6000;

/*
 * The confirmation page may add country and interests to a sign-up it just
 * made. The token ties that post to the sign-up, so nobody can append rows
 * under an address that never signed up. Keyed by the sheet secret, which
 * only this function holds.
 */
const detailsToken = (email: string): string => {
  const secret = process.env.SHEETS_WEBHOOK_SECRET;
  return secret
    ? createHmac("sha256", secret)
        .update(`details:${email.toLowerCase()}`)
        .digest("hex")
        .slice(0, 32)
    : "";
};

const tokenMatches = (email: string, token: unknown): boolean => {
  if (typeof token !== "string") return false;
  const expected = Buffer.from(detailsToken(email));
  const given = Buffer.from(token);
  return (
    expected.length > 0 &&
    given.length === expected.length &&
    timingSafeEqual(given, expected)
  );
};

// A browser posting from another site sends its own Origin. Deploy previews
// and `netlify dev` post to their own host, so match the host, not a list.
const sameOrigin = (req: Request): boolean => {
  const origin = req.headers.get("origin");
  return origin !== null && origin === new URL(req.url).origin;
};

const oneOf = <T extends string>(
  value: unknown,
  allowed: readonly T[],
): T | "" =>
  typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : "";

/*
 * A therapist asks for early access, a demo or a pilot; everyone else joins the
 * waiting list. Consent is the request itself on the waiting list and on early
 * access, so those need it. A demo or pilot request stands on its own.
 */
const leadProblem = (lead: Lead): string | null => {
  if (!EMAIL_PATTERN.test(lead.email)) return "email";
  if (!lead.profile || !lead.request) return "profile";
  const therapist = lead.profile === "therapist";
  if (therapist === (lead.request === "waitlist")) return "request";
  if (
    (lead.request === "waitlist" || lead.request === "early") &&
    !lead.consent
  )
    return "consent";
  return null;
};

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

async function sendEmail(
  email: RenderedEmail,
  to: string,
  replyTo: string,
): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    body: JSON.stringify({
      from: FROM,
      to: [to],
      reply_to: replyTo,
      subject: email.subject,
      html: email.html,
      text: email.text,
    }),
  });
  if (!res.ok) {
    // Cap the upstream body so a verbose Resend error cannot flood the logs.
    const detail = (await res.text()).slice(0, 200);
    throw new Error(`Resend ${res.status}: ${detail}`);
  }
}

export const config: Config = {
  path: "/api/early-access",
  method: "POST",
  rateLimit: {
    windowLimit: 30,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};

export default async (req: Request): Promise<Response> => {
  if (req.method !== "POST")
    return new Response("Method Not Allowed", { status: 405 });
  if (!sameOrigin(req)) return json(403, { error: "Forbidden" });

  // Fail cleanly until the key is wired up in the Netlify dashboard, rather
  // than sending "Bearer undefined" to Resend on every request.
  if (!process.env.RESEND_API_KEY)
    return new Response("Service unavailable", { status: 503 });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse((await req.text()) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return json(400, { error: "Expected a JSON object" });
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { error: "Invalid JSON" });
  }

  try {
    // Honeypot: a real user never fills the hidden field, and its name maps to
    // nothing autofill knows. Pretend success so bots get no signal, record and
    // send nothing, but log the drop so a lost lead shows up in function logs.
    if (oneLine(body.hp_ref)) {
      console.warn("early-access: honeypot filled, request dropped");
      return json(200, { ok: true });
    }

    // The confirmation page's optional extras: one sheet row. A demo or pilot
    // asked for there reaches the team like a first-step request.
    if (body.kind === "details") {
      const email = oneLine(body.email, 320);
      if (!EMAIL_PATTERN.test(email))
        return json(422, { error: "Missing or invalid required fields" });
      if (!tokenMatches(email, body.token))
        return json(403, { error: "Forbidden" });
      const interests = Array.isArray(body.interests)
        ? body.interests
            .slice(0, 5)
            .map((i) => oneLine(i, 60))
            .filter(Boolean)
        : [];
      const asks = oneOf(body.request, ["demo", "pilot"] as const);
      const lead: Lead = {
        name: oneLine(body.name),
        email,
        profile: oneOf(body.profile, PROFILES) || ("" as Lead["profile"]),
        request: asks || "early",
        clinicSize:
          asks === "pilot" ? oneOf(body.clinicSize, CLINIC_SIZES) : "",
        clinic: oneLine(body.clinic, 120),
        companion: "",
        consent: body.updates === true,
        shareCode: "",
        referredBy: "",
        locale: isEmailLocale(body.locale) ? body.locale : DEFAULT_EMAIL_LOCALE,
        source: "",
        medium: "",
        campaign: "",
        content: "",
      };
      const [sheet, audience] = await Promise.all([
        appendDetailsToSheet({
          email,
          country: oneLine(body.country, 60),
          interests,
          request: asks,
          name: lead.name,
          clinic: lead.clinic,
          clinicSize: lead.clinicSize,
          updates: lead.consent,
        }),
        lead.consent
          ? addResendContact(lead)
          : Promise.resolve("no email updates" as const),
      ]);
      if (!asks)
        return sheet === "ok"
          ? json(200, { ok: true })
          : json(500, { error: "Send failed" });

      let teamNotified = false;
      try {
        await sendEmail(
          teamEmail(lead, { sheet, audience }),
          TEAM_TO,
          lead.email,
        );
        teamNotified = true;
      } catch (err) {
        console.error("team notification failed:", err);
      }
      await postLeadToBuzz(lead, { sheet, audience }, teamNotified);
      return teamNotified || sheet === "ok"
        ? json(200, { ok: true })
        : json(500, { error: "Send failed" });
    }

    const request = oneOf(body.request, REQUESTS);
    const lead: Lead = {
      name: oneLine(body.name),
      email: oneLine(body.email, 320),
      profile: oneOf(body.profile, PROFILES) || ("" as Lead["profile"]),
      request: request || ("" as Lead["request"]),
      clinicSize:
        request === "pilot" ? oneOf(body.clinicSize, CLINIC_SIZES) : "",
      clinic: oneLine(body.clinic, 120),
      companion: oneOf(body.companion, COMPANIONS),
      consent: body.consent === true,
      shareCode: SHARE_CODE.test(oneLine(body.shareCode, 12))
        ? oneLine(body.shareCode, 12)
        : "",
      referredBy: SHARE_CODE.test(oneLine(body.referredBy, 12))
        ? oneLine(body.referredBy, 12)
        : "",
      locale: isEmailLocale(body.locale) ? body.locale : DEFAULT_EMAIL_LOCALE,
      source: oneLine(body.source, 100),
      medium: oneLine(body.medium, 100),
      campaign: oneLine(body.campaign, 100),
      content: oneLine(body.content, 100),
    };

    if (leadProblem(lead))
      return json(422, { error: "Missing or invalid required fields" });

    // Write the lead down before anything is sent. Neither call rejects; each
    // reports its own status, which the team email then repeats. Only people
    // who asked for email updates join the Resend audience.
    const [sheet, audience] = await Promise.all([
      appendLeadToSheet(lead),
      lead.consent
        ? addResendContact(lead)
        : Promise.resolve("no email updates" as const),
    ]);
    const persistence = { sheet, audience };

    let teamNotified = false;
    try {
      await sendEmail(teamEmail(lead, persistence), TEAM_TO, lead.email);
      teamNotified = true;
    } catch (err) {
      console.error("team notification failed:", err);
    }

    await postLeadToBuzz(lead, persistence, teamNotified);

    // Only a total loss is an error the visitor should see. If any one of the
    // three landed, the request is safely recorded somewhere we will look.
    if (!teamNotified && sheet !== "ok" && audience !== "ok") {
      console.error("early-access request was not recorded anywhere");
      return json(500, { error: "Send failed" });
    }

    // The confirmation is the one part we can follow up by hand, so a failure
    // here is logged and swallowed rather than shown as a failed submission.
    try {
      const copy = applicantCopy(lead.locale);
      const surveyUrl = oneLine(process.env.EARLY_ACCESS_SURVEY_URL, 500);
      await sendEmail(
        applicantEmail(
          lead,
          copy,
          isSafeHttpsUrl(surveyUrl) ? surveyUrl : undefined,
        ),
        lead.email,
        TEAM_TO,
      );
    } catch (err) {
      console.error("applicant confirmation failed:", err);
    }

    return json(200, { ok: true, token: detailsToken(lead.email) });
  } catch (err) {
    console.error("early-access function error:", err);
    return json(500, { error: "Send failed" });
  }
};
