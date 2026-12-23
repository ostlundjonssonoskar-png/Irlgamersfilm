"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { clipSources } from "@/lib/catalog";
import { QUALITY_ORDER, qualityAllowed } from "@/lib/plans";
import type { ClipId, Quality } from "@/lib/types";
import { useSubscription } from "./SubscriptionProvider";
import { useBrowserOnly } from "./useBrowserOnly";

type VideoPlayerProps = {
  clip: ClipId;
  heading: string;
  subheading?: string;
};

export function VideoPlayer({ clip, heading, subheading }: VideoPlayerProps) {
  useBrowserOnly();
  const { plan, ready } = useSubscription();
  const videoRef = useRef<HTMLVideoElement>(null);
  const sources = clipSources(clip);
  const maxQuality: Quality = plan?.quality ?? "720p";
  const [quality, setQuality] = useState<Quality>(maxQuality);
  const [src, setSrc] = useState(sources[maxQuality]);
  const [playingAd, setPlayingAd] = useState(false);
  const [adKind, setAdKind] = useState<"pre" | "mid" | null>(null);
  const [midrollShown, setMidrollShown] = useState(false);
  const [upgradeFor, setUpgradeFor] = useState<Quality | null>(null);
  const [started, setStarted] = useState(false);
  const resumeAfterAd = useRef(0);
  const pendingSeek = useRef<number | null>(null);
  const shouldPlay = useRef(false);

  function loadSource(nextSrc: string, time: number, play: boolean) {
    pendingSeek.current = time;
    shouldPlay.current = play;
    if (src === nextSrc) {
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = time;
      pendingSeek.current = null;
      if (play) void video.play();
      shouldPlay.current = false;
      return;
    }
    setSrc(nextSrc);
  }

  function handleLoadedMetadata() {
    const video = videoRef.current;
    if (!video) return;
    if (pendingSeek.current != null) {
      video.currentTime = pendingSeek.current;
      pendingSeek.current = null;
    }
    if (shouldPlay.current) {
      shouldPlay.current = false;
      void video.play();
    }
  }

  function playContent(from = 0) {
    setPlayingAd(false);
    setAdKind(null);
    setStarted(true);
    loadSource(sources[quality], from, true);
  }

  function startAd(kind: "pre" | "mid") {
    const video = videoRef.current;
    resumeAfterAd.current = kind === "mid" ? (video?.currentTime ?? 0) : 0;
    setPlayingAd(true);
    setAdKind(kind);
    setStarted(true);
    loadSource("/videos/reklam-720.mp4", 0, true);
  }

  function handlePlayRequest() {
    if (!plan) return;
    if (plan.ads && !started) {
      startAd("pre");
      return;
    }
    playContent(videoRef.current?.currentTime ?? 0);
  }

  function handleEnded() {
    if (playingAd) {
      playContent(resumeAfterAd.current);
    }
  }

  function handleTimeUpdate() {
    const video = videoRef.current;
    if (!video || playingAd || !plan?.ads || midrollShown) return;
    if (video.duration && video.currentTime / video.duration >= 0.45) {
      setMidrollShown(true);
      startAd("mid");
    }
  }

  function changeQuality(next: Quality) {
    if (!qualityAllowed(plan, next)) {
      setUpgradeFor(next);
      return;
    }
    const video = videoRef.current;
    const time = playingAd ? resumeAfterAd.current : (video?.currentTime ?? 0);
    const wasPlaying = Boolean(video && !video.paused && !video.ended);
    setQuality(next);
    setUpgradeFor(null);
    if (!video || playingAd || !started) return;
    loadSource(sources[next], time, wasPlaying);
  }

  if (!ready) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8 text-white/70">
        Laddar spelaren…
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="rounded-3xl border border-[#e8b86d]/30 bg-[#14110c] p-8">
        <h2 className="font-serif text-2xl text-[#f7efe0]">Välj en plan för att titta</h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
          Uppspelningen kräver en aktiv prenumeration. Du kan testa alla planer direkt, utan riktig
          betalning, och se skillnaden i reklam och upplösning.
        </p>
        <Link
          href="/film/planer"
          className="mt-5 inline-flex rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
        >
          Se prenumerationsplaner
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-black">
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          className="h-full w-full"
          src={src}
          poster={sources.poster}
          controls
          playsInline
          preload="metadata"
          onEnded={handleEnded}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
        />
        {!started ? (
          <button
            type="button"
            onClick={handlePlayRequest}
            className="absolute inset-0 flex items-center justify-center bg-black/35"
          >
            <span className="rounded-full bg-[#e8b86d] px-6 py-3 text-sm font-semibold text-[#1a1208]">
              {plan.ads ? "Spela upp med reklam" : "Spela upp"}
            </span>
          </button>
        ) : null}
        {playingAd ? (
          <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#e8b86d] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#1a1208]">
            Reklam {adKind === "mid" ? "· mitt i visningen" : "· före start"}
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-white">{heading}</p>
          {subheading ? <p className="text-sm text-white/60">{subheading}</p> : null}
          <p className="mt-1 text-xs text-white/50">
            Aktiv plan: {plan.name}
            {plan.ads ? " · reklam ingår" : " · reklamfritt"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-[0.16em] text-white/50">Kvalitet</span>
          {QUALITY_ORDER.map((item) => {
            const allowed = qualityAllowed(plan, item);
            const active = quality === item && allowed;
            return (
              <button
                key={item}
                type="button"
                onClick={() => changeQuality(item)}
                className={`rounded-full px-3 py-1.5 text-sm ${
                  active
                    ? "bg-[#e8b86d] text-[#1a1208]"
                    : allowed
                      ? "border border-white/20 text-white"
                      : "border border-white/10 text-white/40"
                }`}
              >
                {item}
                {!allowed ? " · låst" : ""}
              </button>
            );
          })}
        </div>
      </div>

      {upgradeFor ? (
        <div className="border-t border-[#e8b86d]/20 bg-[#14110c] px-4 py-4 text-sm text-white/80">
          <p>
            {upgradeFor} ingår inte i din nuvarande plan ({plan.name}). Uppgradera för att låsa upp
            högre upplösning{plan.ads ? " och reklamfri visning" : ""}.
          </p>
          <Link
            href="/film/planer"
            className="mt-3 inline-flex rounded-full bg-[#e8b86d] px-4 py-2 text-sm font-semibold text-[#1a1208]"
          >
            Uppgradera plan
          </Link>
        </div>
      ) : null}
    </div>
  );
}
