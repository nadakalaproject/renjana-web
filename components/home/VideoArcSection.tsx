"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface VideoWorkItem {
  _id: string;
  title: string;
  subtitle?: string;
  uploadedVideoUrl?: string;
  youtubeUrl?: string;
  thumbnailUrl?: string;
}

function extractYouTubeId(url?: string): string | null {
  if (!url) return null;
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

export default function VideoArcSection({
  videos,
}: {
  videos: VideoWorkItem[];
}) {
  const [progress, setProgress] = useState(0);
  const [currentSlot, setCurrentSlot] = useState(0);
  const [outgoingSlot, setOutgoingSlot] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [orientation, setOrientation] = useState<"landscape" | "portrait">(
    "landscape"
  );

  const progressRef = useRef(0);
  const dragStartYRef = useRef<number | null>(null);
  const dragStartProgressRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const len = videos.length;
  const getVideoAtSlot = (slot: number) => {
    if (len === 0) return null;
    const realIdx = ((slot % len) + len) % len;
    return videos[realIdx];
  };

  const activeIndex = len > 0 ? ((currentSlot % len) + len) % len : 0;
  const activeVideo = getVideoAtSlot(currentSlot);
  const outgoingVideo =
    outgoingSlot !== null ? getVideoAtSlot(outgoingSlot) : null;
  const youtubeId = extractYouTubeId(activeVideo?.youtubeUrl);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 640);
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const switchToSlot = (nextSlot: number) => {
    setCurrentSlot((prev) => {
      if (prev === nextSlot) return prev;
      setOutgoingSlot(prev);
      setIsPlaying(false);
      setOrientation("landscape");

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = setTimeout(() => {
        setOutgoingSlot(null);
      }, 420);

      return nextSlot;
    });
  };

  // Handler Klik & Tarik (Drag) langsung pada judul teks
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (len <= 1) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    dragStartYRef.current = e.clientY;
    dragStartProgressRef.current = progressRef.current;
    pointerIdRef.current = e.pointerId;
    hasDraggedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null || len <= 1) return;
    const deltaY = e.clientY - dragStartYRef.current;

    if (!hasDraggedRef.current && Math.abs(deltaY) > 6) {
      hasDraggedRef.current = true;
      setIsDragging(true);
      if (pointerIdRef.current !== null) {
        try {
          e.currentTarget.setPointerCapture(pointerIdRef.current);
        } catch {}
      }
    }

    if (hasDraggedRef.current) {
      const dragSensitivity = isMobile ? 85 : 105;
      const nextProgress =
        dragStartProgressRef.current - deltaY / dragSensitivity;
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      const nearestSlot = Math.round(nextProgress);
      if (nearestSlot !== currentSlot) {
        switchToSlot(nearestSlot);
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;

    if (hasDraggedRef.current && pointerIdRef.current !== null) {
      try {
        e.currentTarget.releasePointerCapture(pointerIdRef.current);
      } catch {}
    }

    dragStartYRef.current = null;
    pointerIdRef.current = null;

    if (hasDraggedRef.current) {
      setIsDragging(false);
      const snappedSlot = Math.round(progressRef.current);
      progressRef.current = snappedSlot;
      setProgress(snappedSlot);
      switchToSlot(snappedSlot);

      setTimeout(() => {
        hasDraggedRef.current = false;
      }, 60);
    }
  };

  const snapToSlot = (targetSlot: number) => {
    progressRef.current = targetSlot;
    setProgress(targetSlot);
    switchToSlot(targetSlot);
  };

  const getPosterUrl = (item: VideoWorkItem | null) => {
    if (!item) return "";
    if (item.thumbnailUrl) return item.thumbnailUrl;
    const ytId = extractYouTubeId(item.youtubeUrl);
    return ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : "";
  };

  const activePoster = getPosterUrl(activeVideo);
  const outgoingPoster = getPosterUrl(outgoingVideo);

  // Geometri kurva 0 - 180 derajat (-90° di atas sampai +90° di bawah)
  const radius = isMobile ? 185 : 235;
  const pivotLeft = isMobile ? -145 : -150;
  const angleStep = 28;
  const centerSlot = Math.round(progress);
  const renderSlots = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(
    (offset) => centerSlot + offset
  );

  return (
    <section className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-white/10 overflow-hidden">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes videoZoomFitIn {
              0% {
                opacity: 0;
                filter: blur(18px);
                transform: scale(0.9);
              }
              100% {
                opacity: 1;
                filter: blur(0px);
                transform: scale(1);
              }
            }
            @keyframes videoZoomFitOut {
              0% {
                opacity: 1;
                filter: blur(0px);
                transform: scale(1);
              }
              100% {
                opacity: 0;
                filter: blur(18px);
                transform: scale(1.12);
              }
            }
            .animate-video-fit-in {
              animation: videoZoomFitIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
            .animate-video-fit-out {
              animation: videoZoomFitOut 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
          `,
        }}
      />

      {/* Header Section */}
      <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 gsap-fade-up">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-3">
            03 / Visual Motion
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
            Galeri{" "}
            <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
              video.
            </span>
          </h2>
        </div>

        <Link
          href="/visual"
          className="px-6 py-3 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#c8a15e] hover:text-black hover:border-[#c8a15e] transition-all duration-300 w-max"
        >
          Semua Karya Visual →
        </Link>
      </div>

      {len > 0 && activeVideo ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center gsap-fade-up">
          {/* KOLOM KIRI: CARD VIDEO KOTAK (DEFAULT 16:9 + TOGGLE 9:16) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div
              className={`relative w-full overflow-hidden rounded-none bg-neutral-950 border border-white/15 shadow-2xl shadow-black transition-all duration-500 ${
                orientation === "portrait"
                  ? "max-w-[320px] sm:max-w-[350px] aspect-[9/16]"
                  : "max-w-[640px] aspect-video"
              }`}
            >
              {/* Kontrol Pojok Atas: Sumber & Toggle Rasio 16:9 / 9:16 */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-30 pointer-events-none">
                <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-widest text-[#c8a15e]">
                  {youtubeId ? "YouTube" : "Studio Video"}
                </span>

                <div className="flex items-center gap-1 bg-black/80 backdrop-blur-md border border-white/15 p-1 pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => setOrientation("landscape")}
                    className={`px-2.5 py-0.5 text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      orientation === "landscape"
                        ? "bg-[#c8a15e] text-black"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    16:9
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrientation("portrait")}
                    className={`px-2.5 py-0.5 text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      orientation === "portrait"
                        ? "bg-[#c8a15e] text-black"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    9:16
                  </button>
                </div>
              </div>

              {/* LAYER KELUAR (FADE BLUR ZOOM FIT OUT) */}
              {outgoingVideo && outgoingSlot !== currentSlot && (
                <div
                  key={`out-${outgoingSlot}`}
                  className="absolute inset-0 z-10 pointer-events-none animate-video-fit-out"
                >
                  {outgoingPoster ? (
                    <img
                      src={outgoingPoster}
                      alt={outgoingVideo.title || ""}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-neutral-900" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />
                </div>
              )}

              {/* LAYER MASUK / AKTIF (FADE BLUR ZOOM FIT IN) */}
              <div
                key={`in-${currentSlot}`}
                className={`relative w-full h-full z-20 ${
                  outgoingSlot !== null ? "animate-video-fit-in" : ""
                }`}
              >
                {!isPlaying ? (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label={`Putar ${activeVideo.title}`}
                    className="relative w-full h-full group cursor-pointer block text-left"
                  >
                    {activePoster ? (
                      <img
                        src={activePoster}
                        alt={activeVideo.title || "Video Preview"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-neutral-900 flex items-center justify-center text-neutral-500 text-xs">
                        Preview Video
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />

                    {/* Tombol Play di Tengah */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-[#c8a15e] text-black flex items-center justify-center shadow-xl shadow-black/50 group-hover:scale-110 group-hover:bg-white transition-all duration-300">
                        <svg
                          className="w-6 h-6 ml-1"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>

                    {/* Info Bawah Thumbnail */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="truncate">
                        <p className="text-sm font-bold text-white truncate">
                          {activeVideo.title}
                        </p>
                        <p className="text-[11px] uppercase tracking-wider text-neutral-300 truncate">
                          {activeVideo.subtitle || "Visual Production"}
                        </p>
                      </div>
                      <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-black/80 text-[#c8a15e] border border-[#c8a15e]/30">
                        Putar
                      </span>
                    </div>
                  </button>
                ) : activeVideo.uploadedVideoUrl ? (
                  <video
                    src={activeVideo.uploadedVideoUrl}
                    poster={activePoster}
                    autoPlay
                    controls
                    playsInline
                    className="w-full h-full object-cover bg-black"
                  />
                ) : youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
                    title={activeVideo.title || "Renjana Video"}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="w-full h-full bg-black"
                  />
                ) : null}
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: ARC LIST KURVA 0 - 180 DERAJAT + TOMBOL PANAH ATAS/BAWAH */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start justify-center">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full h-[380px] sm:h-[430px] select-none cursor-grab active:cursor-grabbing overflow-hidden"
            >
              {/* Penanda Chevron Statis di Titik Fokus Tengah (0°) */}
              <span
                aria-hidden="true"
                style={{
                  left: `${pivotLeft + radius - 26}px`,
                }}
                className="absolute top-1/2 -translate-y-1/2 text-lg md:text-xl font-bold text-[#c8a15e] pointer-events-none z-20"
              >
                ›
              </span>

              {/* Pivot Lingkaran di Sebelah Kiri */}
              <div
                style={{ left: `${pivotLeft}px` }}
                className="absolute top-1/2 w-0 h-0"
              >
                {renderSlots.map((slot) => {
                  const item = getVideoAtSlot(slot);
                  if (!item) return null;

                  const diff = slot - progress;
                  const thetaDeg = diff * angleStep;

                  if (Math.abs(thetaDeg) > 92) return null;

                  const thetaRad = (thetaDeg * Math.PI) / 180;
                  const x = radius * Math.cos(thetaRad);
                  const y = radius * Math.sin(thetaRad);

                  const isFocused = Math.abs(diff) < 0.35;
                  const angleNorm = Math.min(1, Math.abs(thetaDeg) / 90);
                  const opacity = isFocused
                    ? 1
                    : Math.max(0, Math.pow(1 - angleNorm, 1.35) * 0.68);
                  const scale = isFocused
                    ? 1
                    : Math.max(0.78, 1 - angleNorm * 0.22);

                  const itemStyle: React.CSSProperties = {
                    transform: `translate3d(${x}px, ${y}px, 0) translateY(-50%) rotate(${thetaDeg}deg) scale(${scale})`,
                    transformOrigin: "left center",
                    opacity,
                    transition: isDragging
                      ? "none"
                      : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease",
                  };

                  // Item di titik tengah (0°): klik membuka /visual, atau klik & tarik untuk menggeser
                  if (slot === currentSlot && Math.abs(diff) < 0.45) {
                    return (
                      <Link
                        key={`arc-slot-${slot}`}
                        href="/visual"
                        draggable={false}
                        onClick={(e) => {
                          if (hasDraggedRef.current) e.preventDefault();
                        }}
                        style={itemStyle}
                        title="Lihat detail di halaman Visual"
                        className="absolute left-0 top-0 text-left group w-[260px] sm:w-[330px] z-10 touch-none py-2"
                      >
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#c8a15e] group-hover:text-white transition-colors duration-300 line-clamp-1">
                          {item.title || "Untitled Video"}
                        </h3>
                        <p className="text-xs md:text-sm text-neutral-400 mt-0.5 font-medium uppercase tracking-wider">
                          {item.subtitle || "Visual Production"}
                        </p>
                      </Link>
                    );
                  }

                  // Item lainnya pada busur 0 - 180°: klik atau tarik ke tengah
                  return (
                    <button
                      key={`arc-slot-${slot}`}
                      type="button"
                      draggable={false}
                      onClick={() => {
                        if (!hasDraggedRef.current) {
                          snapToSlot(slot);
                        }
                      }}
                      style={itemStyle}
                      className="absolute left-0 top-0 text-left cursor-grab active:cursor-grabbing group w-[260px] sm:w-[330px] touch-none py-2"
                    >
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-neutral-300 group-hover:text-white transition-colors duration-300 line-clamp-1">
                        {item.title || "Untitled Video"}
                      </h3>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tombol Panah Atas/Bawah & Indikator */}
            {len > 1 && (
              <div className="flex items-center gap-4 mt-1 pl-4 sm:pl-10">
                <button
                  type="button"
                  onClick={() => snapToSlot(currentSlot - 1)}
                  aria-label="Video Sebelumnya"
                  className="w-10 h-10 rounded-full border border-white/15 hover:border-[#c8a15e] hover:bg-[#c8a15e] hover:text-black flex items-center justify-center text-sm transition-colors cursor-pointer"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => snapToSlot(currentSlot + 1)}
                  aria-label="Video Berikutnya"
                  className="w-10 h-10 rounded-full border border-white/15 hover:border-[#c8a15e] hover:bg-[#c8a15e] hover:text-black flex items-center justify-center text-sm transition-colors cursor-pointer"
                >
                  ↓
                </button>
                <span className="text-xs font-mono text-neutral-500 ml-1">
                  {String(activeIndex + 1).padStart(2, "0")} -{" "}
                  {String(len).padStart(2, "0")} • Klik / tarik judul
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <p className="text-center text-neutral-500 text-sm italic py-12">
          Memuat galeri video...
        </p>
      )}
    </section>
  );
}