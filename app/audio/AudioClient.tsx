"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RoughArrowLeft,
  RoughButtonCircle,
  RoughUnderline,
} from "@/components/ui/CreativeAccents";

const getYoutubeId = (url: string) => {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|watch\?v=|watch\?.+&v=))([\w-]{11})/
  );
  return match ? match[1] : null;
};

const INITIAL_AUDIO_LIMIT = 12; // 3 baris x 4 kolom

export default function AudioClient({
  sanityAudioKatalog,
}: {
  sanityAudioKatalog: any[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [showAllAudio, setShowAllAudio] = useState(false);

  const services = [
    {
      num: "01",
      title: "Music Production",
      desc: "Pembuatan aransemen, komposisi musik, dan produksi audio dari ide mentah hingga lagu utuh.",
    },
    {
      num: "02",
      title: "Recording & Tracking",
      desc: "Sesi perekaman vokal dan instrumen profesional dengan standar peralatan industri studio.",
    },
    {
      num: "03",
      title: "Mixing & Mastering",
      desc: "Penyelarasan frekuensi, dinamika audio, dan proses akhir agar karya musik siap rilis di semua platform.",
    },
    {
      num: "04",
      title: "Jingle & Scoring",
      desc: "Pembuatan musik komersial untuk iklan, podcast, jingle media, hingga penataan musik latar film/video.",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".gsap-fade").forEach((section: any) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
            },
          }
        );
      });

      gsap.utils.toArray(".rough-stroke path").forEach((path: any) => {
        const length = path.getTotalLength ? path.getTotalLength() : 400;
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: path,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const displayedAudio = showAllAudio
    ? sanityAudioKatalog
    : sanityAudioKatalog.slice(0, INITIAL_AUDIO_LIMIT);

  const handleToggleAudio = () => {
    setShowAllAudio((prev) => !prev);
    setTimeout(() => ScrollTrigger.refresh(), 100);
  };

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-black text-white pt-32 pb-20 px-6 md:px-10 selection:bg-[#c8a15e] selection:text-black"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* HERO HEADER */}
        <div className="mb-24 md:mb-32 flex flex-col items-center text-center gsap-fade">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-4">
            Divisi Audio
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white mb-8">
            Identitas{" "}
            <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
              suara.
            </span>
          </h1>
          <p className="max-w-2xl text-neutral-400 text-sm md:text-base leading-relaxed">
            Divisi Audio Renjana Studio memadukan eksplorasi musikalitas dengan
            standar produksi teknis untuk menghasilkan{" "}
            <RoughUnderline>karya audio</RoughUnderline> yang kuat dan
            berjiwa.
          </p>
        </div>

        {/* SECTION LAYANAN KAMI */}
        <div className="py-20 border-t border-white/10 flex flex-col lg:flex-row items-start gap-12 lg:gap-16 gsap-fade">
          <div className="lg:w-1/3 shrink-0 w-full">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-3">
              Spesialisasi
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
              Layanan{" "}
              <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                kami.
              </span>
            </h2>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {services.map((service) => (
              <div
                key={service.num}
                className="bg-neutral-900/40 border border-white/10 p-7 hover:border-[#c8a15e]/60 hover:bg-neutral-900/80 transition-all duration-300 group"
              >
                <span className="text-xs font-mono text-[#c8a15e] block mb-4">
                  / {service.num}
                </span>
                <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-[#c8a15e] transition-colors mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION KATALOG AUDIO (MAKS 12 ITEM / 3 BARIS DI AWAL) */}
        <div className="py-20 border-t border-white/10 gsap-fade">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-3">
                Diskografi & Produksi
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
                Katalog{" "}
                <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                  audio.
                </span>
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-500">
              {String(sanityAudioKatalog.length).padStart(2, "0")} RILISAN
            </span>
          </div>

          {sanityAudioKatalog.length === 0 ? (
            <p className="text-neutral-500 text-sm italic">
              Belum ada karya yang diunggah.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {displayedAudio.map((item: any) => {
                  const hasYoutube = !!item.youtubeUrl;
                  const hasUploadedVideo = !!item.videoUploadUrl;
                  const hasUploadedAudio = !!item.audioUploadUrl;

                  const ytId = hasYoutube ? getYoutubeId(item.youtubeUrl) : null;
                  const ytThumbnail = ytId
                    ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                    : null;

                  const imageUrl =
                    item.coverImageUrl ||
                    ytThumbnail ||
                    (hasUploadedVideo ? null : "/images/renjana-logo.jpg");

                  return (
                    <div
                      key={item._id}
                      onClick={() => setSelectedItem(item)}
                      className="flex flex-col group cursor-pointer"
                    >
                      <div className="relative w-full aspect-square bg-neutral-950 overflow-hidden rounded-none border border-white/10 group-hover:border-[#c8a15e]/50 transition-colors mb-4 flex items-center justify-center">
                        {hasUploadedVideo &&
                        !item.coverImageUrl &&
                        !hasYoutube ? (
                          <video
                            src={item.videoUploadUrl}
                            className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
                            preload="metadata"
                          />
                        ) : (
                          <img
                            src={imageUrl!}
                            alt={item.title || "Audio Cover"}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                          />
                        )}

                        {(hasYoutube ||
                          hasUploadedVideo ||
                          hasUploadedAudio) && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
                            <div className="bg-[#c8a15e] text-black w-14 h-14 flex items-center justify-center rounded-full shadow-xl group-hover:scale-110 transition-transform duration-300">
                              <svg
                                className="w-6 h-6 ml-0.5"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                            {item.type || "Audio"}
                          </span>
                          {(hasYoutube ||
                            hasUploadedVideo ||
                            hasUploadedAudio) && (
                            <span className="text-[10px] bg-[#c8a15e]/15 text-[#c8a15e] border border-[#c8a15e]/30 px-2 py-0.5 uppercase font-mono tracking-wider">
                              {hasUploadedAudio ? "Audio" : "Video"}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-white group-hover:text-[#c8a15e] transition-colors line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-neutral-400 text-sm line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {sanityAudioKatalog.length > INITIAL_AUDIO_LIMIT && (
                <div className="mt-14 flex justify-center">
                  <button
                    type="button"
                    onClick={handleToggleAudio}
                    className="px-8 py-3.5 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#c8a15e] hover:text-black hover:border-[#c8a15e] transition-all duration-300 cursor-pointer"
                  >
                    {showAllAudio
                      ? "Tampilkan Lebih Sedikit ↑"
                      : `Tampilkan Semua (${sanityAudioKatalog.length}) ↓`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* SECTION CALL TO ACTION (SERAGAM DENGAN HOME) */}
        <section className="py-12 max-w-5xl mx-auto">
          <div className="gsap-fade bg-neutral-900/80 border border-white/10 p-10 md:p-16 rounded-[2.5rem] text-center relative overflow-hidden">
            <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#c8a15e]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-[#c8a15e]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6 text-white">
                Mari Utarakan{" "}
                <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                  ide anda.
                </span>
              </h2>
              <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-10">
                Punya proyek musik, rekaman vokal, atau kebutuhan audio yang
                ingin diwujudkan? Kami siap berdiskusi dan membantu
                merealisasikannya.
              </p>

              <div className="relative inline-flex items-center justify-center">
                <RoughArrowLeft />
                <div className="relative group">
                  <RoughButtonCircle />
                  <Link
                    href="/kontak"
                    className="relative z-10 inline-flex items-center justify-center px-10 py-4 text-white group-hover:text-[#c8a15e] font-extrabold uppercase tracking-widest text-sm transition-colors duration-300"
                  >
                    <span>Hubungi Kami</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* POP-UP DETAIL KARYA & MEDIA PLAYER */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] bg-neutral-950 border border-white/15 rounded-none overflow-hidden flex flex-col md:flex-row shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              aria-label="Tutup"
              className="absolute top-4 right-4 z-50 text-white hover:text-black hover:bg-[#c8a15e] bg-black/70 w-10 h-10 flex items-center justify-center rounded-full transition-colors border border-white/20 cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* AREA MEDIA KIRI */}
            <div className="w-full md:w-2/3 bg-black flex flex-col items-center justify-center relative min-h-[320px] md:min-h-[500px] p-6">
              {selectedItem.youtubeUrl ? (
                <iframe
                  src={`https://www.youtube.com/embed/${getYoutubeId(
                    selectedItem.youtubeUrl
                  )}?autoplay=1`}
                  className="w-full h-full absolute inset-0"
                  allow="autoplay; fullscreen"
                />
              ) : selectedItem.videoUploadUrl ? (
                <video
                  src={selectedItem.videoUploadUrl}
                  controls
                  autoPlay
                  controlsList="nodownload"
                  poster={selectedItem.coverImageUrl}
                  onCanPlay={(e) => {
                    e.currentTarget.volume = 0.5;
                  }}
                  className="w-full max-h-[85vh] object-contain shadow-2xl bg-black"
                />
              ) : selectedItem.audioUploadUrl ? (
                <div className="flex flex-col items-center justify-center w-full max-w-md gap-6">
                  <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-none overflow-hidden shadow-2xl border border-white/15">
                    <img
                      src={
                        selectedItem.coverImageUrl || "/images/renjana-logo.jpg"
                      }
                      alt={selectedItem.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <audio
                    src={selectedItem.audioUploadUrl}
                    controls
                    autoPlay
                    controlsList="nodownload"
                    onCanPlay={(e) => {
                      e.currentTarget.volume = 0.5;
                    }}
                    className="w-full rounded-full"
                  />
                </div>
              ) : (
                <img
                  src={selectedItem.coverImageUrl || "/images/renjana-logo.jpg"}
                  alt={selectedItem.title}
                  className="w-full h-full object-contain max-h-[80vh]"
                />
              )}
            </div>

            {/* AREA DETAIL TEKS KANAN */}
            <div className="w-full md:w-1/3 p-6 md:p-8 flex flex-col overflow-y-auto bg-neutral-900 border-t md:border-t-0 md:border-l border-white/10">
              <div className="flex-grow">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#c8a15e] mb-2 block">
                  {selectedItem.type || "Audio"}
                </span>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-6">
                  {selectedItem.title}
                </h2>
                <div className="text-neutral-300 text-sm leading-relaxed whitespace-pre-line mb-8">
                  {selectedItem.description ||
                    "Tidak ada deskripsi untuk karya ini."}
                </div>
              </div>

              {selectedItem.youtubeUrl && (
                <a
                  href={selectedItem.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#c8a15e] text-black rounded-full font-extrabold uppercase tracking-wider text-xs hover:bg-white transition-all shadow-lg"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                  Dengarkan di YouTube
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}