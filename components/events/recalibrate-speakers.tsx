"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  HeartHandshake,
  Mic,
  type LucideIcon,
} from "lucide-react";
import {
  RECALIBRATE_EVENT,
  type RecalibrateSpeaker,
  type RecalibrateSpeakerIcon,
} from "@/lib/events/recalibrate";

const SPEAKER_ICONS: Record<RecalibrateSpeakerIcon, LucideIcon> = {
  hosts: HeartHandshake,
  work: BriefcaseBusiness,
  word: BookOpen,
  comedy: Mic,
};

function SpeakerGlyph({ speaker }: { speaker: RecalibrateSpeaker }) {
  const Icon = SPEAKER_ICONS[speaker.icon];
  return <Icon strokeWidth={2} aria-hidden="true" focusable="false" />;
}

function SpeakerPortrait({ speaker }: { speaker: RecalibrateSpeaker }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`rll-portrait rll-portrait--${speaker.accent}`}>
      <span className="rll-portrait__block rll-portrait__block--a" aria-hidden="true" />
      <span className="rll-portrait__block rll-portrait__block--b" aria-hidden="true" />
      {!failed ? (
        <Image
          src={speaker.image}
          alt={`Portrait of ${speaker.name}`}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1020px) 42vw, 30vw"
          className="rll-portrait__img"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="rll-portrait__monogram" aria-hidden="true">
          {speaker.initials}
        </span>
      )}
    </div>
  );
}

export function RecalibrateSpeakersGrid({
  speakers,
}: {
  speakers: RecalibrateSpeaker[];
}) {
  const [active, setActive] = useState<RecalibrateSpeaker | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const open = useCallback((speaker: RecalibrateSpeaker) => {
    openerRef.current =
      document.activeElement instanceof HTMLButtonElement
        ? document.activeElement
        : null;
    setActive(speaker);
  }, []);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus();
    };
  }, [active, close]);

  return (
    <>
      <div className="rll-speakers__grid">
        {speakers.map((speaker) => (
          <article
            key={speaker.id}
            className={`rll-speaker${speaker.feature ? " rll-speaker--feature" : ""}`}
          >
            <div className="rll-speaker__portrait-wrap">
              <span className="rll-speaker__icon">
                <SpeakerGlyph speaker={speaker} />
              </span>
              <span className="rll-speaker__tag">{speaker.tag}</span>
              <SpeakerPortrait speaker={speaker} />
            </div>

            <div className="rll-speaker__body">
              <h3 className="rll-speaker__name">{speaker.name}</h3>
              <p className="rll-speaker__role">{speaker.role}</p>
              <p className="rll-speaker__bio">{speaker.shortBio}</p>
              <button
                type="button"
                className="rll-speaker__more"
                onClick={() => open(speaker)}
                aria-haspopup="dialog"
              >
                Read full bio <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {active ? (
        <div
          className="rll-modal"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            className="rll-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rll-modal-title"
          >
            <button
              ref={closeRef}
              type="button"
              className="rll-modal__close"
              onClick={close}
              aria-label="Close speaker bio"
            >
              ×
            </button>

            <div className="rll-modal__portrait">
              <SpeakerPortrait speaker={active} />
            </div>

            <div className="rll-modal__content">
              <p className="rll-modal__eyebrow">
                <span className="rll-modal__eyebrow-icon">
                  <SpeakerGlyph speaker={active} />
                </span>
                {active.tag}
              </p>
              <h3 id="rll-modal-title" className="rll-modal__name">
                {active.name}
              </h3>
              <p className="rll-modal__role">{active.role}</p>

              <div className="rll-modal__body">
                {active.longBio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="rll-modal__tags" aria-label="Focus areas">
                {active.highlights.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className="rll-modal__foot">
                <Link
                  href={RECALIBRATE_EVENT.registerHref}
                  className="rll-btn rll-btn--lime"
                  onClick={close}
                >
                  Reserve your seat
                </Link>
                <span>Free admission · {RECALIBRATE_EVENT.dateShort}</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
