"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  HeartHandshake,
  Mic,
  type LucideIcon,
} from "lucide-react";
import type {
  RecalibrateSpeaker,
  RecalibrateSpeakerIcon,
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
  const showPhoto = Boolean(speaker.image) && !failed;

  return (
    <div
      className={`rll-portrait rll-portrait--${speaker.accent}${showPhoto ? " rll-portrait--photo" : ""}`}
    >
      <span className="rll-portrait__block rll-portrait__block--a" aria-hidden="true" />
      <span className="rll-portrait__block rll-portrait__block--b" aria-hidden="true" />
      {showPhoto ? (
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
  return (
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
          </div>
        </article>
      ))}
    </div>
  );
}
