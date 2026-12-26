"use client";

import { useRef, useState } from "react";
import { videoContent } from "./videoContent";
import styles from "./application.module.css";

export default function IntroductionVideo() {
  const player = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [speed, setSpeed] = useState(1);
  const { videoUrl, posterUrl, cues } = videoContent;
  if (!videoUrl) {
    return (
      <div className={styles.videoPlaceholder} aria-label="Introduction video placeholder">
        {/* Existing application photo, shown until the introduction is uploaded. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles["video-photo"]} src={posterUrl || "https://nciholasegner.s3.us-east-2.amazonaws.com/website_content/dogs-and-me.webp"} alt="Nicholas with Marty and Woody" onError={(event) => { event.currentTarget.hidden = true; }} />
        <div className={styles["video-copy"]}>
          <h2>Getting to know me</h2>
          <p>Introduction video in production</p>
        </div>
      </div>
    );
  }

  const visibleCues = cues.filter(
    ({ startTime, endTime }) => currentTime >= startTime && currentTime <= endTime,
  );
  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  if (!speeds.includes(speed)) speeds.push(speed);

  function syncTime(event) {
    setCurrentTime(event.currentTarget.currentTime);
  }

  return (
    <>
      <video
        ref={player}
        className={styles.video}
        aria-label="Nicholas Egner’s introduction"
        src={videoUrl}
        poster={posterUrl || undefined}
        controls
        playsInline
        preload="metadata"
        onTimeUpdate={syncTime}
        onSeeked={syncTime}
        onRateChange={(event) => setSpeed(event.currentTarget.playbackRate)}
      />
      <label className={styles.speed}>
        Playback speed
        <select
          value={speed}
          onChange={(event) => { player.current.playbackRate = Number(event.target.value); }}
        >
          {speeds.map((rate) => <option key={rate} value={rate}>{rate}×</option>)}
        </select>
      </label>
      <div className={styles.cues} aria-live="polite">
        {visibleCues.map((cue) => (
          <a
            key={cue.id}
            href={cue.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => player.current?.pause()}
          >
            {cue.title}
          </a>
        ))}
      </div>
    </>
  );
}

