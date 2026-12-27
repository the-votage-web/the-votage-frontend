"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import ChatWidget from "@/components/ui/Chatwidget";
import type { PortalEvent } from "@/lib/events/get-event";

type FormState = "idle" | "busy" | "success" | "error";

interface EventPortalProps {
  event: PortalEvent;
  initialTab?: "checkin" | "register";
  /** Renders only this tab with no tab switcher or access to the other tab. */
  lockedTab?: "checkin" | "register";
}

const REFERRAL_OPTIONS = [
  "Friend or Family",
  "Invited by Someone",
  "Social Media (Instagram, Facebook, X, TikTok)",
  "WhatsApp",
  "Youtube",
  "Church Website",
  "Google Search",
  "Flyer or Poster",
  "Church Announcement / Service",
  "Previous Church Program",
  "Other",
];

/** "#1742b7" → "23, 66, 183" for use inside rgba(). */
function hexToRgb(hex: string): string {
  const full = hex.replace("#", "").trim();
  const normalized =
    full.length === 3
      ? full
          .split("")
          .map((c) => c + c)
          .join("")
      : full;
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return "0, 0, 0";
  const value = parseInt(normalized, 16);
  return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
}

export function EventPortal({
  event,
  initialTab = "checkin",
  lockedTab,
}: EventPortalProps) {
  const accent = event.accent;
  const rgb = hexToRgb(accent);
  const focusRing = `0 0 0 3px rgba(${rgb}, 0.18)`;
  const accentShadow = `0 4px 14px rgba(${rgb}, 0.3)`;
  const basePath = `/events/${event.slug}`;
  const eventDetails = [
    event.dateLabel && { icon: "📅", label: event.dateLabel },
    event.timeLabel && { icon: "⏰", label: event.timeLabel },
    event.location && { icon: "📍", label: event.location },
  ].filter(Boolean) as { icon: string; label: string }[];
  const router = useRouter();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get("tab");
  const activeTab: "checkin" | "register" =
    lockedTab ??
    (tabParam === "register" || tabParam === "registration"
      ? "register"
      : tabParam
        ? "checkin"
        : initialTab);

  // Registration state
  const [fullName, setFullName] = useState("");
  const [regPhone, setRegPhone] = useState(
    () => searchParams.get("phone") ?? "",
  );
  const [regEmail, setRegEmail] = useState("");
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [howDidYouHear, setHowDidYouHear] = useState("");
  const [countryAndState, setCountryAndState] = useState("");
  const [regState, setRegState] = useState<FormState>("idle");
  const [regMessage, setRegMessage] = useState("");
  const [isDuplicate, setIsDuplicate] = useState(false);

  function switchTab(tab: "checkin" | "register") {
    if (lockedTab) return;
    setRegState("idle");
    setRegMessage("");
    setIsDuplicate(false);

    const params = new URLSearchParams(searchParams.toString());
    if (tab === "register") {
      params.set("tab", "registration");
    } else {
      params.delete("tab");
    }
    const query = params.toString();
    router.replace(query ? `${basePath}?${query}` : basePath);
  }

  // Handle Registration submit
  async function handleRegistrationSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (regState === "busy") return;

    if (!fullName.trim() || !regPhone.trim()) {
      setRegState("error");
      setRegMessage("Please provide both your Full name and Phone number.");
      return;
    }

    const trimmedEmail = regEmail.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setRegState("error");
      setRegMessage("Please enter a valid email address, or leave it blank.");
      return;
    }

    if (!howDidYouHear) {
      setRegState("error");
      setRegMessage("Please select how you heard about the event.");
      return;
    }

    if (!countryAndState.trim()) {
      setRegState("error");
      setRegMessage("Please enter your Country and State.");
      return;
    }

    setRegState("busy");
    setRegMessage("");
    setIsDuplicate(false);

    try {
      const res = await fetch(`/api/events/${event.slug}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          phone_number: regPhone.trim(),
          ...(trimmedEmail ? { email: trimmedEmail } : {}),
          heard_about_us: howDidYouHear,
          state_country: countryAndState.trim(),
          ...(event.registrationQuestions.length > 0
            ? {
                // Every question is sent, so an unticked box is saved as an explicit "no".
                responses: Object.fromEntries(
                  event.registrationQuestions.map((q) => [
                    q.id,
                    Boolean(answers[q.id]),
                  ]),
                ),
              }
            : {}),
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        detail?: string;
        session_code?: string;
      } | null;

      if (res.status === 201) {
        setRegState("success");
        setIsDuplicate(false);
        setRegMessage(
          data?.detail || `Registration successful! Welcome to ${event.name}.`,
        );
        setFullName("");
        setRegPhone("");
        setRegEmail("");
        setHowDidYouHear("");
        setCountryAndState("");
        setAnswers({});
      } else if (res.status === 409) {
        setRegState("error");
        setIsDuplicate(true);
        setRegMessage(
          data?.detail ||
            "You are already registered for this event! You can proceed directly to check-in.",
        );
      } else {
        setRegState("error");
        setIsDuplicate(false);
        setRegMessage(
          data?.detail ||
            "Registration failed. Please check your details and try again.",
        );
      }
    } catch {
      setRegState("error");
      setIsDuplicate(false);
      setRegMessage(
        "Network error. Please check your connection and try again.",
      );
    }
  }

  return (
    <main id="portal" className="rls-main">
      {/* Success Banner */}
      {activeTab === "register" && regMessage && regState === "success" && (
        <div role="alert" className="rls-banner rls-banner--success">
          {regMessage}
        </div>
      )}

      {/* Error / Duplicate Banner */}
      {activeTab === "register" && regMessage && regState === "error" && (
        <div role="alert" className="rls-banner rls-banner--error">
          <span className="rls-banner__icon" aria-hidden="true">
            {isDuplicate ? "📋" : "⚠️"}
          </span>
          <div className="rls-banner__content">
            <div className="rls-banner__title">
              {isDuplicate ? "Already Registered" : "Registration Notice"}
            </div>
            <div className="rls-banner__body">{regMessage}</div>

            {isDuplicate && !lockedTab && (
              <button
                className="rls-banner__action"
                onClick={() => switchTab("checkin")}
                type="button"
              >
                <span>Go to Check-in</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div className="rls-shell">
        <Link href="/" className="rls-back">
          <span aria-hidden="true">&larr;</span>
          <span>{event.backLabel}</span>
        </Link>

        <header className="rls-portal-head">
          <p className="rls-eyebrow">
            The Executive Forum &middot; 09 January 2027
          </p>
          <h2 className="rls-portal-title">
            {lockedTab === "checkin"
              ? "Check-in"
              : lockedTab === "register"
                ? "Registration"
                : "Check-in & Registration"}
          </h2>
          <p className="rls-portal-lead">
            {lockedTab === "checkin" ? (
              <>
                Already registered? Type your registered phone number below to
                mark your attendance.
              </>
            ) : lockedTab === "register" ? (
              <>
                Save your seat below. Registration is free and only takes a
                minute.
              </>
            ) : (
              <>
                Already registered? Use the <strong>Check-in</strong> tab to
                mark your attendance. Joining us? Use the{" "}
                <strong>Registration</strong> tab to save your seat.
              </>
            )}
          </p>
        </header>

        {/* Tab Switcher */}
        {!lockedTab && (
          <nav aria-label="Attendance tabs" className="rls-tabs">
            <button
              onClick={() => switchTab("checkin")}
              type="button"
              aria-pressed={activeTab === "checkin"}
              className={`rls-tab${activeTab === "checkin" ? " rls-tab--active" : ""}`}
            >
              Check-in
            </button>
            <button
              onClick={() => switchTab("register")}
              type="button"
              aria-pressed={activeTab === "register"}
              className={`rls-tab${activeTab === "register" ? " rls-tab--active" : ""}`}
            >
              Registration
            </button>
          </nav>
        )}

        {/* Content Card */}
        <div
          className={`rls-card ${activeTab === "checkin" ? "rls-card--chat" : "rls-card--form"}`}
        >
          {activeTab === "checkin" ? (
            /* =================== CHECK-IN TAB: Conversational Message Bot =================== */
            <ChatWidget
              apiUrl={`/api/events/${event.slug}/checkin`}
              title={`${event.name} Check-in`}
              welcomeMessage={`Hi! 👋 I'm here to help you check in for ${event.name}.\n\nPlease type your registered phone number to get started (e.g. 08012345678).\n\n`}
              containerStyle={{
                minHeight: "clamp(480px, 68dvh, 620px)",
                height: "clamp(480px, 68dvh, 620px)",
                padding: 0,
                background: "transparent",
              }}
            />
          ) : (
            /* =================== REGISTRATION TAB =================== */
            <form onSubmit={handleRegistrationSubmit} className="rls-form">
              <div>
                <h3 className="rls-form__title">Save Your Seat</h3>
                <p className="rls-form__hint">
                  Registration is free and only takes a minute.
                </p>
              </div>

              {/* 1. Full name */}
              <label className="rls-field">
                <span className="rls-field__label">Full name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (regState === "error") {
                      setRegState("idle");
                      setRegMessage("");
                    }
                  }}
                  placeholder="e.g. John Doe"
                  className="rls-input"
                />
              </label>

              {/* 2. Phone number */}
              <label className="rls-field">
                <span className="rls-field__label">Phone number</span>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => {
                    setRegPhone(e.target.value);
                    if (regState === "error") {
                      setRegState("idle");
                      setRegMessage("");
                    }
                  }}
                  placeholder="e.g. 0801 234 5678"
                  className="rls-input"
                />
              </label>

              {/* 3. Email address (optional) */}
              <label className="rls-field">
                <span className="rls-field__label">Email address</span>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => {
                    setRegEmail(e.target.value);
                    if (regState === "error") {
                      setRegState("idle");
                      setRegMessage("");
                    }
                  }}
                  placeholder="e.g. john@example.com"
                  className="rls-input"
                />
              </label>

              {/* 4. How did you hear about the program (dropdown) */}
              <label className="rls-field">
                <span className="rls-field__label">
                  How did you hear about us
                </span>
                <div className="rls-select-wrap">
                  <select
                    required
                    value={howDidYouHear}
                    onChange={(e) => {
                      setHowDidYouHear(e.target.value);
                      if (regState === "error") {
                        setRegState("idle");
                        setRegMessage("");
                      }
                    }}
                    className={`rls-select${howDidYouHear ? "" : " rls-select--placeholder"}`}
                  >
                    <option value="" disabled>
                      Select how you heard about us
                    </option>
                    {REFERRAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <span className="rls-select-chevron" aria-hidden="true">
                    <svg
                      fill="#ff9a11"
                      height="10"
                      viewBox="0 0 12 10"
                      width="12"
                    >
                      <path d="M6 10L0 0h12L6 10z" />
                    </svg>
                  </span>
                </div>
              </label>

              {/* 5. Country and state */}
              <label className="rls-field">
                <span className="rls-field__label">Country and state</span>
                <input
                  type="text"
                  required
                  value={countryAndState}
                  onChange={(e) => {
                    setCountryAndState(e.target.value);
                    if (regState === "error") {
                      setRegState("idle");
                      setRegMessage("");
                    }
                  }}
                  placeholder="e.g. Lagos, Nigeria"
                  className="rls-input"
                />
              </label>

              {/* 6. Event-specific yes/no questions (configured in lib/events/config.ts) */}
              {event.registrationQuestions.map((q) => {
                const checked = Boolean(answers[q.id]);
                return (
                  <fieldset
                    key={q.id}
                    style={{
                      border: 0,
                      margin: 0,
                      padding: 0,
                      display: "grid",
                      gap: 7,
                    }}
                  >
                    {q.question && (
                      <legend
                        style={{
                          padding: 0,
                          marginBottom: 7,
                          fontSize: "0.82rem",
                          fontWeight: 600,
                          letterSpacing: "0.04em",
                          color: "#ffffff",
                          fontFamily: "var(--font-poppins)",
                        }}
                      >
                        {q.question}
                      </legend>
                    )}
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        cursor: "pointer",
                        border: `1px solid ${checked ? accent : "rgba(64, 156, 240, 0.45)"}`,
                        background: checked
                          ? `rgba(${rgb}, 0.22)`
                          : "rgba(255, 255, 255, 0.06)",
                        borderRadius: 11,
                        padding: "12px 14px",
                        transition:
                          "border-color 140ms ease, background 140ms ease",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) =>
                          setAnswers((prev) => ({
                            ...prev,
                            [q.id]: e.target.checked,
                          }))
                        }
                        style={{
                          width: 20,
                          height: 20,
                          margin: 0,
                          flexShrink: 0,
                          accentColor: accent,
                          cursor: "pointer",
                        }}
                      />
                      <span
                        style={{
                          fontSize: "0.95rem",
                          color: "#ffffff",
                          fontFamily: "var(--font-poppins)",
                        }}
                      >
                        {q.label}
                      </span>
                    </label>
                  </fieldset>
                );
              })}

              {/* Submit Button (circle arrow + SUBMIT pill design) */}
              <div className="rls-submit-row">
                <button
                  type="submit"
                  disabled={regState === "busy"}
                  className="rls-submit"
                >
                  <span className="rls-submit__circle">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </span>
                  <span className="rls-submit__pill">
                    <span className="rls-submit__text">
                      {regState === "busy" ? "Submitting…" : "SUBMIT"}
                    </span>
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
