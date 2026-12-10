/**
 * Behaviour checks for src/lib/joinFields.ts: each field is reported once,
 * leaving reports what was filled, and a submitted form reports no leave.
 *
 * It bundles the real module with the analytics import stubbed out, so no
 * browser or PostHog is needed.
 *
 *   npm run check:join-fields
 */

import { build } from "esbuild";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { rm } from "node:fs/promises";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "node_modules", ".cache", "join-fields-check.mjs");

await build({
  entryPoints: [join(root, "src", "lib", "joinFields.ts")],
  outfile: out,
  bundle: true,
  format: "esm",
  platform: "neutral",
  logLevel: "warning",
  plugins: [
    {
      name: "analytics-stub",
      setup(b) {
        b.onResolve({ filter: /^@\/lib\/analytics$/ }, () => ({
          path: "analytics",
          namespace: "stub",
        }));
        b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
          contents: `export const trackEvent = () => {};`,
        }));
      },
    },
  ],
});

const { joinFieldTracker } = await import(
  pathToFileURL(out).href + `?t=${Date.now()}`
);

const results = [];
const check = (name, pass, detail) => results.push({ name, pass, detail });
const recorder = () => {
  const sent = [];
  return { sent, send: (event, props) => sent.push({ event, props }) };
};

{
  const { sent, send } = recorder();
  const t = joinFieldTracker("therapist", send);
  t.filled("email");
  t.filled("email");
  t.filled("consent");
  check(
    "a field is reported once",
    sent.length === 2 && sent[0].props.field === "email",
    JSON.stringify(sent),
  );
  t.left();
  const left = sent.at(-1);
  check(
    "leaving reports the filled fields and the audience",
    left.event === "join_form_left" &&
      left.props.audience === "therapist" &&
      left.props.field_count === 2 &&
      left.props.fields_completed.join() === "email,consent",
    JSON.stringify(left),
  );
  t.left();
  t.filled("name");
  check(
    "after leaving, nothing more is reported",
    sent.length === 3,
    sent.length,
  );
}

{
  const { sent, send } = recorder();
  const t = joinFieldTracker("parent", send);
  t.filled("email");
  t.submitted();
  t.left();
  check(
    "a submitted form reports no leave",
    sent.every((s) => s.event !== "join_form_left"),
    JSON.stringify(sent),
  );
}

{
  const { sent, send } = recorder();
  joinFieldTracker("adult", send).invalid(["email", "consent"]);
  check(
    "invalid lists field names only",
    sent[0].event === "join_form_invalid" &&
      sent[0].props.fields.join() === "email,consent",
    JSON.stringify(sent),
  );
}

{
  const { sent, send } = recorder();
  const t = joinFieldTracker("therapist", send);
  t.filled("email");
  t.setAudience("patient");
  t.setAudience("family");
  check(
    "switching audiences sends no leave",
    sent.every((s) => s.event !== "join_form_left"),
    JSON.stringify(sent),
  );
  t.filled("email");
  t.left();
  t.left();
  const leaves = sent.filter((s) => s.event === "join_form_left");
  check(
    "the one leave carries the last audience and how many were tried",
    leaves.length === 1 &&
      leaves[0].props.audience === "family" &&
      leaves[0].props.audiences_tried === 3 &&
      leaves[0].props.fields_completed.join() === "email",
    JSON.stringify(leaves),
  );
}

{
  const { sent, send } = recorder();
  const t = joinFieldTracker("therapist", send);
  t.setAudience("patient");
  t.filled("email");
  check(
    "a field after a switch carries the new audience",
    sent[0]?.props.audience === "patient",
    JSON.stringify(sent),
  );
}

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
