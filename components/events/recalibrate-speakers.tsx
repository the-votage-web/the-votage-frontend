"use client";

import Image from "next/image";
import { useState } from "react";
import type { RecalibrateSpeaker } from "@/lib/events/recalibrate";

const HOST_PORTRAIT_LAYERS = [
  { key: "anwinli", src: "/img/Anwinli.png", className: "rll-hosts__person--anwinli" },
  { key: "ohis", src: "/img/Apst. Ohis (1).png", className: "rll-hosts__person--ohis" },
] as const;

function SpeakerPortrait({ speaker }: { speaker: RecalibrateSpeaker }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(speaker.image) && !failed;

  if (speaker.feature) {
    return (
      <div
        className={`rll-portrait rll-portrait--${speaker.accent} rll-portrait--photo rll-portrait--hosts`}
        role="img"
        aria-label={`Portrait of ${speaker.name}`}
      >
        {showPhoto ? (
          <div className="rll-hosts__canvas">
            {HOST_PORTRAIT_LAYERS.map((layer) => (
              <span key={layer.key} className={`rll-hosts__person ${layer.className}`}>
                <Image
                  src={layer.src}
                  alt=""
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 640px) 92vw, (max-width: 1020px) 42vw, 520px"
                  className="rll-hosts__img"
                  onError={() => setFailed(true)}
                />
              </span>
            ))}
          </div>
        ) : (
          <span className="rll-portrait__monogram" aria-hidden="true">
            {speaker.initials}
          </span>
        )}
      </div>
    );
  }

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
          preload
          fetchPriority="high"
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
