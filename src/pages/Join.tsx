import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CheckIcon,
  ChevronLeftIcon,
  ExclamationCircleIcon,
  WifiIcon,
} from "@heroicons/react/24/outline";
import { SEO } from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  AUDIENCE,
  isAudience,
  type Audience,
} from "@/components/join/companions";
import {
  Check,
  Done,
  FormHero,
  Landing,
  ShareCard,
  Story,
  SubmitButton,
  type Request,
  type Sent,
} from "@/components/join/Screens";
import { fill } from "@/components/join/fill";
import { shareMessage } from "@/components/join/shareMessage";
import "@/components/join/join.css";
import { trackFormSubmit } from "@/lib/analytics";
import { getCampaign, getReferral, leadEventProperties } from "@/lib/utm";
import { joinFieldTracker, type JoinFieldTracker } from "@/lib/joinFields";
import {
  CLINIC_SIZES,
  EMAIL_PATTERN,
  SHARE_CODE,
  type ClinicSize,
} from "@/lib/join-contract";
import { useLocale, useT } from "@/i18n";

const COUNTRIES = ["PT", "ES", "GB", "IE", "FR", "DE", "NL", "IT", "BR", "US"];
const INTERESTS = ["stutter", "dld", "unsure"] as const;
/* The sheet gets English labels whatever the visitor's language. */
const INTEREST_LABELS: Record<(typeof INTERESTS)[number], string> = {
  stutter: "Stuttering",
  dld: "Developmental language conditions",
  unsure: "Not sure yet",
};
const SHARE_KEY = "upspeech_share";
/* How far down the sky the sun sits on each screen, 0 to 1. */
const SUN = { landing: 0, story: 0.33, form: 0.66, done: 1 };

const shareCode = (): string => {
  try {
    const kept = sessionStorage.getItem(SHARE_KEY);
    if (kept && SHARE_CODE.test(kept)) return kept;
  } catch {
    // Storage blocked: a fresh code per visit is fine.
  }
  const code = Math.random().toString(36).slice(2, 8).padEnd(6, "0");
  try {
    sessionStorage.setItem(SHARE_KEY, code);
  } catch {
    // Storage blocked: the code lasts for this page view only.
  }
  return code;
};

export default function Join() {
  const t = useT().join;
  const locale = useLocale();
  const [params, setParams] = useSearchParams();
  const forParam = params.get("for");
  const aud: Audience | null = isAudience(forParam) ? forParam : null;
  const figure = params.get("from") === "figure";
  const [sent, setSent] = useState<Sent | null>(null);
  const step = params.get("step");
  // Only friends still have a story and a form; everyone else signs up on the
  // landing, so an old `&step=form` link lands there with the choice made.
  const screen: keyof typeof SUN =
    aud && step === "done" && sent
      ? "done"
      : aud !== "friend"
        ? "landing"
        : step === "form" || step === "done"
          ? "form"
          : "story";

  const [code] = useState(shareCode);
  const link = `upspeech.app/join?ref=${code}`;

  const [request, setRequest] = useState<Request>("early");
  const [team, setTeam] = useState<ClinicSize>("small");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [clinic, setClinic] = useState("");
  const [hpRef, setHpRef] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sendError, setSendError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [slow, setSlow] = useState(false);
  const [exDone, setExDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [country, setCountry] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [savingDetails, setSavingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState(false);
  const formRef = useRef<HTMLElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const focusEmail = useRef(!!aud);
  const fields = useRef<JoinFieldTracker | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  // A preselected audience, from a link or a click, puts the cursor in the
  // email field. Arrowing through the choices leaves focus on them.
  useEffect(() => {
    if (screen !== "landing" || !focusEmail.current) return;
    focusEmail.current = false;
    emailRef.current?.focus();
  }, [screen, aud]);

  // Leaving the flow from anywhere (the header, Back to the landing) starts a
  // new sign-up rather than reopening the last confirmation.
  useEffect(() => {
    if (!aud && sent) setSent(null);
  }, [aud, sent]);

  // One tracker per visit, from the first audience picked until a send. A
  // later pick only relabels it; leaving /join unsent reports the fields.
  useEffect(() => {
    if (!aud || (screen !== "form" && screen !== "landing")) return;
    if (!fields.current || fields.current.closed)
      fields.current = joinFieldTracker(aud);
    else fields.current.setAudience(aud);
  }, [screen, aud]);

  useEffect(() => {
    const leave = () => fields.current?.left();
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, []);

  const go = (next: { for?: Audience | null; step?: "form" | "done" }) => {
    const p = new URLSearchParams();
    const target = next.for === undefined ? aud : next.for;
    if (target) p.set("for", target);
    // The figure greeting names one companion, so it ends when the audience changes.
    if (figure && target === aud) p.set("from", "figure");
    if (next.step) p.set("step", next.step);
    setErrors({});
    setSendError(false);
    setParams(p);
  };

  const pick = (a: Audience, by: "click" | "arrow") => {
    if (a === "friend") return go({ for: a });
    if (a === aud) {
      if (by === "click") emailRef.current?.focus();
      return;
    }
    const p = new URLSearchParams({ for: a });
    setErrors({});
    setSendError(false);
    focusEmail.current = by === "click";
    setParams(p, { replace: true });
  };

  const isTherapist = aud === "therapist";
  const isFriend = aud === "friend";
  const kind = isTherapist ? "early" : "waitlist";
  // Pressing the labelled button is the opt-in; only friends tick a box.
  const optedIn = isFriend ? consent : true;
  const asks = request === "early" ? "" : request;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email.trim()) e.email = t.form.errorEmailEmpty;
    else if (!EMAIL_PATTERN.test(email.trim()))
      e.email = t.form.errorEmailInvalid;
    if (isFriend && !consent) e.consent = t.form.errorConsent;
    return e;
  };

  const submit = async () => {
    if (submitting || !aud) return;
    const e = validate();
    setErrors(e);
    setSendError(false);
    if (Object.keys(e).length) {
      fields.current?.invalid(Object.keys(e));
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    fields.current?.filled("email");
    const campaign = getCampaign();
    const properties = leadEventProperties(
      { profile: AUDIENCE[aud].profile, request: kind },
      campaign,
    );
    setSubmitting(true);
    const slowTimer = window.setTimeout(() => setSlow(true), 2500);
    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hp_ref: hpRef,
          email: email.trim(),
          profile: AUDIENCE[aud].profile,
          request: kind,
          companion: AUDIENCE[aud].companion,
          consent: optedIn,
          shareCode: isFriend ? code : "",
          referredBy: getReferral(),
          locale,
          ...campaign,
        }),
      });
      if (!res.ok) throw new Error(`early-access ${res.status}`);
      const { token } = (await res.json()) as { token?: string };
      trackFormSubmit("waitlist_form", true, properties);
      fields.current?.submitted();
      setSent({
        token: token ?? "",
        request: kind,
        email: email.trim(),
        consent: optedIn,
      });
      setSaved(false);
      go({ step: "done" });
    } catch (err) {
      console.error("Join submission error:", err);
      trackFormSubmit("waitlist_form", false, properties);
      setSendError(true);
    } finally {
      window.clearTimeout(slowTimer);
      setSlow(false);
      setSubmitting(false);
    }
  };

  const saveDetails = async () => {
    if (savingDetails || !aud || !sent) return;
    setSavingDetails(true);
    setDetailsError(false);
    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "details",
          email: sent.email,
          token: sent.token,
          country,
          interests: interests.map(
            (k) => INTEREST_LABELS[k as (typeof INTERESTS)[number]],
          ),
          ...(isTherapist && {
            profile: AUDIENCE[aud].profile,
            request: asks,
            clinicSize: asks === "pilot" ? team : "",
            name: name.trim(),
            clinic: clinic.trim(),
            locale,
          }),
        }),
      });
      if (!res.ok) throw new Error(`early-access details ${res.status}`);
      if (isTherapist && asks) setSent({ ...sent, request: asks });
      setSaved(true);
    } catch (err) {
      console.error("Join details error:", err);
      setDetailsError(true);
    } finally {
      setSavingDetails(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard?.writeText(`https://${link}`).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const shareLink = () => {
    if (navigator.share)
      navigator
        .share({
          title: "UpSpeech",
          text: shareMessage(t.mocks.sentMessages),
          url: `https://${link}`,
        })
        .catch(() => {});
    else copyLink();
  };

  const restart = () => {
    setSent(null);
    setEmail("");
    setName("");
    setClinic("");
    setRequest("early");
    setConsent(false);
    setSaved(false);
    setDetailsError(false);
    setTeam("small");
    setCountry("");
    setInterests([]);
    go({ for: null });
  };

  return (
    <div className="join">
      <SEO
        title={t.seoTitle}
        description={t.seoDescription}
        path="/join"
        locale={locale}
      />
      <Header />
      <div className="j-scene" aria-hidden="true">
        <div className="j-sun" style={{ top: 100 + SUN[screen] * 160 }} />
        <div className="j-hill j-hill-1" />
        <div className="j-hill j-hill-2" />
        <div className="j-hill j-hill-3" />
      </div>

      <main id="main" className="j-main">
        {screen === "landing" && (
          <Landing picked={aud} figure={figure} onPick={pick}>
            {aud && (
              <section
                ref={formRef}
                className={`j-card${submitting ? " j-busy" : ""}`}
                aria-labelledby="j-aud-h"
              >
                <div className="j-field">
                  <label htmlFor="j-email">
                    {isTherapist ? t.form.workEmail : t.form.email}
                  </label>
                  <input
                    ref={emailRef}
                    id="j-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="off"
                    spellCheck={false}
                    placeholder={
                      isTherapist
                        ? t.form.workEmailPlaceholder
                        : t.form.emailPlaceholder
                    }
                    value={email}
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? "j-email-error" : "j-email-note"
                    }
                    onBlur={() => {
                      if (email.trim()) fields.current?.filled("email");
                    }}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter") {
                        ev.preventDefault();
                        submit();
                      }
                    }}
                    onChange={(ev) => {
                      setEmail(ev.target.value);
                      if (
                        errors.email &&
                        EMAIL_PATTERN.test(ev.target.value.trim())
                      )
                        setErrors(({ email: _, ...rest }) => rest);
                    }}
                  />
                  {errors.email && (
                    <span className="j-err-line" id="j-email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  name="hp_ref"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={hpRef}
                  onChange={(ev) => setHpRef(ev.target.value)}
                  style={{ position: "absolute", left: -9999, opacity: 0 }}
                />
                {sendError && (
                  <div className="j-alert" role="alert">
                    {t.form.errorSend}
                  </div>
                )}
                {slow && (
                  <div className="j-status" role="status">
                    <WifiIcon
                      width={20}
                      height={20}
                      aria-hidden="true"
                      style={{ flex: "none" }}
                    />
                    <span>
                      <b>{t.form.slowTitle}</b> {t.form.slowBody}
                    </span>
                  </div>
                )}
                <SubmitButton
                  className="j-btn"
                  busy={submitting}
                  label={submitting ? t.form.saving : t.form.submit[kind]}
                  onClick={submit}
                />
                <p className="j-hint" id="j-email-note">
                  {isTherapist ? t.form.noteEarly : t.form.noteWaitlist}
                </p>
              </section>
            )}
          </Landing>
        )}
        {screen === "story" && aud && (
          <Story
            aud={aud}
            figure={figure}
            exDone={exDone}
            onExDone={() => setExDone((d) => !d)}
            link={link}
            onBack={() => go({ for: null })}
            footer={
              <button
                type="button"
                className="j-btn"
                onClick={() => go({ step: "form" })}
              >
                {t.actions.getLink}
              </button>
            }
          />
        )}
        {screen === "form" && (
          <div className="j-pad j-wide">
            <div className="j-aside">
              <button type="button" className="j-back" onClick={() => go({})}>
                <ChevronLeftIcon width={20} height={20} aria-hidden="true" />
                {t.back}
              </button>
              <FormHero />
            </div>
            <div className="j-col">
              <ShareCard
                link={link}
                copied={copied}
                onCopy={copyLink}
                onShare={shareLink}
              />
              <section
                ref={formRef}
                className={`j-card${submitting ? " j-busy" : ""}`}
                aria-labelledby="j-updates"
              >
                <div className="j-group" style={{ gap: 2 }}>
                  <div className="j-card-h">
                    <h2 id="j-updates">{t.form.updatesTitle}</h2>
                    <span className="j-hint">{t.form.optionalTag}</span>
                  </div>
                  <p className="j-hint" style={{ fontSize: 13.5 }}>
                    {t.form.updatesHint}
                  </p>
                </div>

                {Object.keys(errors).length > 0 && (
                  <div className="j-alert" role="alert">
                    <ExclamationCircleIcon
                      width={20}
                      height={20}
                      aria-hidden="true"
                      style={{ flex: "none" }}
                    />
                    {Object.keys(errors).length === 1
                      ? t.form.errorsOne
                      : fill(t.form.errorsMany, {
                          count: String(Object.keys(errors).length),
                        })}
                  </div>
                )}

                <div className="j-field">
                  <label htmlFor="j-email">{t.form.email}</label>
                  <input
                    id="j-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="off"
                    spellCheck={false}
                    placeholder={t.form.emailPlaceholder}
                    value={email}
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? "j-email-error" : undefined
                    }
                    onBlur={() => {
                      if (email.trim()) fields.current?.filled("email");
                    }}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter") {
                        ev.preventDefault();
                        submit();
                      }
                    }}
                    onChange={(ev) => {
                      setEmail(ev.target.value);
                      if (
                        errors.email &&
                        EMAIL_PATTERN.test(ev.target.value.trim())
                      )
                        setErrors(({ email: _, ...rest }) => rest);
                    }}
                  />
                  {errors.email && (
                    <span className="j-err-line" id="j-email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  name="hp_ref"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={hpRef}
                  onChange={(ev) => setHpRef(ev.target.value)}
                  style={{ position: "absolute", left: -9999, opacity: 0 }}
                />

                <div>
                  <button
                    type="button"
                    className="j-check"
                    role="checkbox"
                    aria-checked={consent}
                    aria-invalid={!!errors.consent}
                    aria-describedby={
                      errors.consent ? "j-consent-error" : undefined
                    }
                    onClick={() => {
                      if (!consent) fields.current?.filled("consent");
                      setConsent((c) => !c);
                      setErrors(({ consent: _, ...rest }) => rest);
                    }}
                  >
                    <span className="j-box">
                      <CheckIcon
                        width={15}
                        height={15}
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="t">
                      <b>{t.form.consent}</b>
                      <small>{t.form.consentHint}</small>
                    </span>
                  </button>
                  {errors.consent && (
                    <span
                      className="j-err-line"
                      id="j-consent-error"
                      style={{ paddingLeft: 36 }}
                    >
                      {errors.consent}
                    </span>
                  )}
                </div>
                {sendError && (
                  <div className="j-alert" role="alert">
                    {t.form.errorSend}
                  </div>
                )}
                <SubmitButton
                  className="j-btn ghost"
                  busy={submitting}
                  label={submitting ? t.form.saving : t.form.submit.friend}
                  onClick={submit}
                />
              </section>
            </div>
          </div>
        )}
        {screen === "done" && aud && sent && (
          <Done
            aud={aud}
            sent={sent}
            share={
              isFriend ? (
                <ShareCard
                  link={link}
                  copied={copied}
                  onCopy={copyLink}
                  onShare={shareLink}
                />
              ) : null
            }
            tailor={
              saved ? (
                <span className="j-saved">
                  <Check />
                  {t.done.saved}
                </span>
              ) : isTherapist ? (
                <>
                  <div className="j-group">
                    <span className="j-lbl" id="j-req">
                      {t.form.requestLabel}
                    </span>
                    <div
                      className="j-pills"
                      role="group"
                      aria-labelledby="j-req"
                    >
                      {(["demo", "pilot"] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          className="j-pill"
                          aria-pressed={request === r}
                          onClick={() =>
                            setRequest(request === r ? "early" : r)
                          }
                        >
                          {t.form.requests[r]}
                        </button>
                      ))}
                    </div>
                  </div>
                  {request === "pilot" && (
                    <div className="j-group">
                      <span className="j-lbl">{t.form.teamLabel}</span>
                      <div
                        className="j-pills"
                        role="group"
                        aria-label={t.form.teamLabel}
                      >
                        {CLINIC_SIZES.map((size) => (
                          <button
                            key={size}
                            type="button"
                            className="j-pill"
                            aria-pressed={team === size}
                            onClick={() => setTeam(size)}
                          >
                            {t.form.teams[size]}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="j-two">
                    <div className="j-field">
                      <label htmlFor="j-name">{t.form.name}</label>
                      <input
                        id="j-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(ev) => setName(ev.target.value)}
                      />
                    </div>
                    <div className="j-field">
                      <label htmlFor="j-clinic">{t.form.clinic}</label>
                      <input
                        id="j-clinic"
                        type="text"
                        autoComplete="organization"
                        value={clinic}
                        onChange={(ev) => setClinic(ev.target.value)}
                      />
                    </div>
                  </div>
                  {asks && (
                    <p className="j-hint">
                      {fill(t.form.requestHint, {
                        request: t.form.requestNouns[asks],
                      })}
                    </p>
                  )}
                  {detailsError && (
                    <div className="j-alert" role="alert">
                      {t.form.errorSend}
                    </div>
                  )}
                  <button
                    type="button"
                    className="j-btn ghost"
                    style={{ minHeight: 48 }}
                    disabled={savingDetails}
                    aria-busy={savingDetails}
                    onClick={saveDetails}
                  >
                    {asks ? t.form.submit[asks] : t.done.save}
                  </button>
                </>
              ) : (
                <>
                  <div className="j-field">
                    <select
                      aria-label={t.done.country}
                      value={country}
                      onChange={(ev) => setCountry(ev.target.value)}
                    >
                      <option value="">{t.done.country}</option>
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {regionName(c, locale)}
                        </option>
                      ))}
                      <option value="other">{t.done.countryOther}</option>
                    </select>
                  </div>
                  <span className="j-hint">{t.done.interestsHint}</span>
                  <div className="j-pills">
                    {INTERESTS.map((k) => (
                      <button
                        key={k}
                        type="button"
                        className="j-pill soft"
                        aria-pressed={interests.includes(k)}
                        onClick={() =>
                          setInterests((list) =>
                            list.includes(k)
                              ? list.filter((x) => x !== k)
                              : [...list, k],
                          )
                        }
                      >
                        {interests.includes(k) && <Check size={16} />}
                        {t.done.interests[k]}
                      </button>
                    ))}
                  </div>
                  {detailsError && (
                    <div className="j-alert" role="alert">
                      {t.form.errorSend}
                    </div>
                  )}
                  <button
                    type="button"
                    className="j-btn ghost"
                    style={{ minHeight: 48 }}
                    disabled={savingDetails}
                    aria-busy={savingDetails}
                    onClick={saveDetails}
                  >
                    {t.done.save}
                  </button>
                </>
              )
            }
            onRestart={restart}
          />
        )}
        {screen === "done" && aud && !isFriend && (
          <Story
            aud={aud}
            figure={false}
            exDone={exDone}
            onExDone={() => setExDone((d) => !d)}
            link={link}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

const regionName = (code: string, locale: string) => {
  try {
    return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
};
