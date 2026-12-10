/**
 * Posts each early-access request to the team's Buzz #growth channel.
 *
 * The post leaves out the name, the email and the clinic name: Buzz is chat,
 * and those identify the person. The secret goes in a header, and both values
 * live only in the Netlify env. Like the stores in leads.ts, it never throws,
 * and a timeout bounds it.
 */

import { clinicSizeLabel, profileLabel, requestLabel } from "./copy";
import type { Lead, Persistence } from "./email-template";

const POST_TIMEOUT_MS = 3000;

export const buzzSummary = (
  lead: Lead,
  persistence: Persistence,
  teamNotified: boolean,
): string => {
  const size = clinicSizeLabel("en", lead.clinicSize);
  const parts = [
    `🙋 Early access: ${profileLabel("en", lead.profile)}, ${requestLabel("en", lead.request)}`,
    size && `clinic size ${size}`,
    `locale ${lead.locale}`,
    lead.source &&
      `from ${lead.source}${lead.campaign ? ` / ${lead.campaign}` : ""}`,
    lead.referredBy && "referred by a friend",
  ].filter(Boolean);
  const failed = [
    persistence.sheet !== "ok" && "sheet",
    persistence.audience !== "ok" &&
      persistence.audience !== "no email updates" &&
      persistence.audience !== "at sign-up" &&
      "Resend audience",
    !teamNotified && "team email",
  ].filter(Boolean);
  const warning = failed.length
    ? `. ⚠️ Not recorded in: ${failed.join(", ")}`
    : "";
  return `${parts.join(", ")}${warning}`;
};

export const postLeadToBuzz = async (
  lead: Lead,
  persistence: Persistence,
  teamNotified: boolean,
): Promise<"ok" | "skipped" | "failed"> => {
  const url = process.env.BUZZ_GROWTH_WEBHOOK_URL;
  const secret = process.env.BUZZ_GROWTH_WEBHOOK_SECRET;
  if (!url || !secret) return "skipped";

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Webhook-Secret": secret,
      },
      body: JSON.stringify({
        summary: buzzSummary(lead, persistence, teamNotified),
        link: "",
        details: "",
      }),
      signal: AbortSignal.timeout(POST_TIMEOUT_MS),
    });
    if (res.ok) return "ok";
    console.error(`buzz post failed: HTTP ${res.status}`);
    return "failed";
  } catch (err) {
    console.error("buzz post failed:", (err as Error).name);
    return "failed";
  }
};
