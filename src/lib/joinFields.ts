import { trackEvent } from "@/lib/analytics";

export type JoinField =
  | "request"
  | "clinic_size"
  | "email"
  | "name"
  | "clinic"
  | "consent";

type Send = (event: string, properties: Record<string, unknown>) => void;

/**
 * One visit to the join form: which fields the visitor filled, by name, and
 * where they left. What they typed never leaves the page.
 */
export const joinFieldTracker = (audience: string, send: Send = trackEvent) => {
  const filled = new Set<JoinField>();
  let closed = false;
  return {
    filled(field: JoinField) {
      if (closed || filled.has(field)) return;
      filled.add(field);
      send("join_field_completed", { audience, field });
    },
    invalid(fields: string[]) {
      send("join_form_invalid", { audience, fields });
    },
    submitted() {
      closed = true;
    },
    left() {
      if (closed) return;
      closed = true;
      send("join_form_left", {
        audience,
        fields_completed: [...filled],
        field_count: filled.size,
      });
    },
  };
};

export type JoinFieldTracker = ReturnType<typeof joinFieldTracker>;
