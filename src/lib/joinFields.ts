import { trackEvent } from "@/lib/analytics";

export type JoinField = "email" | "consent";

type Send = (event: string, properties: Record<string, unknown>) => void;

/**
 * One visit to /join: which fields the visitor filled, by name, and where they
 * left. Picking another audience is not leaving; the events carry the latest.
 * What they typed never leaves the page.
 */
export const joinFieldTracker = (audience: string, send: Send = trackEvent) => {
  const filled = new Set<JoinField>();
  const tried = new Set([audience]);
  let current = audience;
  let closed = false;
  return {
    get closed() {
      return closed;
    },
    setAudience(next: string) {
      if (closed) return;
      current = next;
      tried.add(next);
    },
    filled(field: JoinField) {
      if (closed || filled.has(field)) return;
      filled.add(field);
      send("join_field_completed", { audience: current, field });
    },
    invalid(fields: string[]) {
      send("join_form_invalid", { audience: current, fields });
    },
    submitted() {
      closed = true;
    },
    left() {
      if (closed) return;
      closed = true;
      send("join_form_left", {
        audience: current,
        fields_completed: [...filled],
        field_count: filled.size,
        audiences_tried: tried.size,
      });
    },
  };
};

export type JoinFieldTracker = ReturnType<typeof joinFieldTracker>;
