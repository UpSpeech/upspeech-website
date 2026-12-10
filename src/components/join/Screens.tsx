import type { KeyboardEvent, ReactNode } from "react";
import {
  ArrowPathIcon,
  ArrowUpOnSquareIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EnvelopeIcon,
  LinkIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Companion from "@/components/Companion";
import {
  AUDIENCE,
  AUDIENCES,
  COMPANION_ACCENTS,
  COMPANION_TINTS,
  type Audience,
} from "./companions";
import * as Mock from "./Mocks";
import { useT } from "@/i18n";
import { fill } from "./fill";

export type Request = "early" | "demo" | "pilot";
export type Sent = {
  /** Proves to the function that a later details post follows this sign-up. */
  token: string;
  request: Request | "waitlist";
  email: string;
  consent: boolean;
};

const foundLine = (line: string, species: string) =>
  fill(line, { name: species[0].toUpperCase() + species.slice(1) });

export const Check = ({ size = 18 }: { size?: number }) => (
  <CheckIcon width={size} height={size} strokeWidth={2} aria-hidden="true" />
);

export function SubmitButton({
  className,
  busy,
  label,
  onClick,
}: {
  className: string;
  busy: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={className}
      aria-busy={busy}
      onClick={onClick}
    >
      {busy && <span className="j-spinner" />}
      {label}
    </button>
  );
}

export function Landing({
  picked,
  figure,
  onPick,
  children,
}: {
  picked: Audience | null;
  /** Arrived by scanning a printed companion figure. */
  figure: boolean;
  onPick: (a: Audience, by: "click" | "arrow") => void;
  children: ReactNode;
}) {
  const t = useT().join;
  const found = figure && picked ? AUDIENCE[picked].companion : null;
  const choices = AUDIENCES.filter((a) => a !== "friend");
  const row = (a: Audience, mark: ReactNode) => {
    const c = AUDIENCE[a].companion;
    return (
      <>
        <span
          className="j-bust"
          style={{ background: COMPANION_TINTS[c] }}
          aria-hidden="true"
        >
          <Companion species={c} accent={COMPANION_ACCENTS[c]} size={76} />
        </span>
        <span className="j-txt">
          <b>{t.audiences[a].label}</b>
          <small>{t.audiences[a].line}</small>
        </span>
        {mark}
      </>
    );
  };
  // Arrow keys move the choice, as in a native radio group.
  const onKey = (ev: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      ev.key
    ];
    if (!move) return;
    ev.preventDefault();
    const next = choices[(i + move + choices.length) % choices.length];
    onPick(next, "arrow");
    document.getElementById(`j-aud-${next}`)?.focus();
  };
  return (
    <div className="j-pad j-wide j-landing">
      <div className="j-aside">
        {found && (
          <div
            className="j-hero j-found-hero"
            style={{ background: COMPANION_TINTS[found] }}
          >
            <span className="j-found">{foundLine(t.found, found)}</span>
            <span className="j-hero-c" aria-hidden="true">
              <Companion
                species={found}
                accent={COMPANION_ACCENTS[found]}
                size={112}
              />
            </span>
          </div>
        )}
        <div className="j-lead">
          <h1>
            {t.titleLead} <span>{t.titleAccent}</span>
          </h1>
          <p>{t.lead}</p>
        </div>
      </div>
      <div className="j-col">
        <h2 className="j-list-h" id="j-aud-h">
          {t.listTitle}
        </h2>
        <div className="j-aud">
          <div className="j-aud" role="radiogroup" aria-labelledby="j-aud-h">
            {choices.map((a, i) => (
              <button
                key={a}
                id={`j-aud-${a}`}
                type="button"
                role="radio"
                aria-checked={picked === a}
                tabIndex={(picked ?? choices[0]) === a ? 0 : -1}
                className="j-aud-row"
                onClick={() => onPick(a, "click")}
                onKeyDown={(ev) => onKey(ev, i)}
              >
                {row(a, <span className="j-radio" aria-hidden="true" />)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="j-aud-row"
            onClick={() => onPick("friend", "click")}
          >
            {row(
              "friend",
              <ChevronRightIcon
                width={20}
                height={20}
                color="#50526b"
                aria-hidden="true"
              />,
            )}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Story({
  aud,
  figure,
  exDone,
  onExDone,
  link,
  onBack,
  footer,
}: {
  aud: Audience;
  figure: boolean;
  exDone: boolean;
  onExDone: () => void;
  link: string;
  /** Without these the story is reading under Done, a level below its h1. */
  onBack?: () => void;
  footer?: ReactNode;
}) {
  const Title = onBack ? "h1" : "h2";
  const t = useT().join;
  const a = t.audiences[aud];
  const c = AUDIENCE[aud].companion;
  const accent = COMPANION_ACCENTS[c];
  const tint = COMPANION_TINTS[c];
  const mocks: Record<Audience, ReactNode[]> = {
    therapist: [
      <Mock.Assign tint={tint} />,
      <Mock.Week accent={accent} />,
      <Mock.Report />,
    ],
    patient: [
      <Mock.Notification />,
      <Mock.Exercise done={exDone} onToggle={onExDone} />,
      <Mock.TherapistNote accent={accent} />,
    ],
    family: [
      <Mock.Plan tint={tint} />,
      <Mock.LeoWeek accent={accent} />,
      <Mock.AnaNote />,
    ],
    friend: [
      <Mock.Strip accent={accent} filled={false} />,
      <Mock.Strip accent={accent} filled />,
      <Mock.SentLink link={link} />,
    ],
  };

  return (
    <div className="j-pad j-wide">
      <div className="j-aside">
        {onBack && (
          <button type="button" className="j-back" onClick={onBack}>
            <ChevronLeftIcon width={20} height={20} aria-hidden="true" />
            {t.back}
          </button>
        )}
        <div className="j-hero" style={{ background: tint }}>
          {figure && <span className="j-found">{foundLine(t.found, c)}</span>}
          <Title>{a.title}</Title>
          <span className="j-hero-c" aria-hidden="true">
            <Companion species={c} accent={accent} size={112} />
          </span>
        </div>
        <p className="j-sub">{a.sub}</p>
        {aud === "therapist" && (
          <div className="j-stat">
            <b>{t.stat.value}</b>
            <p>{t.stat.text}</p>
          </div>
        )}
        {footer && <div className="j-foot">{footer}</div>}
      </div>
      <div className="j-col">
        <section
          className="j-group"
          style={{ gap: 14 }}
          aria-labelledby="j-steps"
        >
          <div className="j-steps-h">
            <h2 id="j-steps">{a.stepsTitle}</h2>
            <p>{a.stepsLead}</p>
          </div>
          <ol className="j-steps">
            {a.steps.map((step, i) => (
              <li key={i} className="j-step">
                <span className="j-num" style={{ background: tint }}>
                  {i + 1}
                </span>
                <div className="j-step-card">
                  <span className="j-when">{step.when}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  {mocks[aud][i]}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

export function FormHero() {
  const t = useT().join;
  const c = AUDIENCE.friend.companion;
  return (
    <div className="j-form-hero" style={{ background: COMPANION_TINTS[c] }}>
      <div className="j-txt">
        <h1 id="j-form-title">{t.form.titles.friend}</h1>
        <p>{t.form.leads.friend}</p>
      </div>
      <span className="j-hero-c" aria-hidden="true">
        <Companion species={c} accent={COMPANION_ACCENTS[c]} size={84} />
      </span>
    </div>
  );
}

export function ShareCard({
  link,
  copied,
  onCopy,
  onShare,
}: {
  link: string;
  copied: boolean;
  onCopy: () => void;
  onShare: () => void;
}) {
  const t = useT().join.form;
  return (
    <section className="j-card" aria-labelledby="j-link">
      <h2 id="j-link">{t.linkTitle}</h2>
      <p>{t.linkBody}</p>
      <div className="j-share">
        <LinkIcon
          width={18}
          height={18}
          color="#50526b"
          aria-hidden="true"
          style={{ flex: "none" }}
        />
        <span>{link}</span>
        <button type="button" onClick={onCopy}>
          {copied ? t.copied : t.copy}
        </button>
      </div>
      <button type="button" className="j-btn" onClick={onShare}>
        <ArrowUpOnSquareIcon width={20} height={20} aria-hidden="true" />
        {t.share}
      </button>
    </section>
  );
}

export function Done({
  aud,
  sent,
  share,
  tailor,
  onRestart,
}: {
  aud: Audience;
  sent: Sent;
  share: ReactNode;
  tailor: ReactNode;
  onRestart: () => void;
}) {
  const t = useT().join;
  const d = t.done;
  const c = AUDIENCE[aud].companion;
  const isRequest = sent.request === "demo" || sent.request === "pilot";
  const title =
    sent.request === "pilot"
      ? d.titles.pilot
      : sent.request === "demo"
        ? d.titles.demo
        : d.titles.waitlist;
  const line = isRequest
    ? d.lineRequest
    : aud === "friend"
      ? d.lineFriend
      : fill(d.lineWaitlist, { email: sent.email });

  const next: [typeof EnvelopeIcon, string, string][] = [];
  if (sent.request === "demo")
    next.push([UserGroupIcon, d.nextDemo, d.nextContactSub]);
  else if (sent.request === "pilot")
    next.push([UserGroupIcon, d.nextPilot, d.nextContactSub]);
  if (sent.consent) {
    next.push([
      EnvelopeIcon,
      d.nextWelcome,
      fill(d.nextWelcomeSub, { email: sent.email }),
    ]);
    next.push([ArrowPathIcon, d.nextUpdates, d.nextUpdatesSub]);
  }

  return (
    <div className="j-pad j-wide j-done">
      <div className="j-aside">
        <div className="j-done-card" style={{ background: COMPANION_TINTS[c] }}>
          <span aria-hidden="true">
            <Companion species={c} accent={COMPANION_ACCENTS[c]} size={88} />
          </span>
          <div className="j-txt">
            <span className="j-badge">
              <i>
                <CheckIcon
                  width={10}
                  height={10}
                  strokeWidth={3.5}
                  aria-hidden="true"
                />
              </i>
              {isRequest ? d.requestReceived : d.signedUp}
            </span>
            <h1>{title}</h1>
            <p className="ph-no-capture">{line}</p>
          </div>
        </div>
        {next.length > 0 && (
          <section className="j-next" aria-labelledby="j-next">
            <h2 id="j-next">{d.nextTitle}</h2>
            {next.map(([IconCmp, title, sub]) => (
              <div key={title} className="j-next-row">
                <span className="ic">
                  <IconCmp
                    width={18}
                    height={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <b>{title}</b>
                  <small className="ph-no-capture">{sub}</small>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
      <div className="j-col">
        {share}
        <section className="j-card" aria-labelledby="j-tailor">
          <div className="j-card-h">
            <h2 id="j-tailor">
              {aud === "therapist" ? d.moreTitle : d.tailorTitle}
            </h2>
            <span className="j-hint">{t.form.optionalTag}</span>
          </div>
          {tailor}
        </section>
        <button
          type="button"
          className="j-btn ghost j-restart"
          onClick={onRestart}
        >
          {d.restart}
        </button>
      </div>
    </div>
  );
}
