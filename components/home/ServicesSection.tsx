"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ServicesSection() {
  const [mutedVideos, setMutedVideos] = useState<{ [key: string]: boolean }>({
    music: true,
    visual: true,
  });

  const toggleMute = (
    key: string,
    e: React.MouseEvent<HTMLVideoElement>
  ) => {
    const video = e.currentTarget;
    video.muted = !video.muted;
    setMutedVideos((prev) => ({ ...prev, [key]: video.muted }));
  };

  return (
    <section className="py-24 px-6 md:px-10 max-w-[1400px] mx-auto">
      <div className="gsap-fade-up mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-3">
            02 / Spesialisasi
          </span>
          <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tight text-white">
            Layanan{" "}
            <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
              kami.
            </span>
          </h2>
        </div>
        <p className="text-neutral-400 text-sm md:text-base max-w-md leading-relaxed">
          Tiga pilar utama Renjana Studio dalam merancang pengalaman suara,
          visual, dan gaya yang berkarakter.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 01. Music Production */}
        <div className="gsap-fade-up group bg-neutral-900/60 border border-white/10 rounded-none overflow-hidden flex flex-col hover:border-[#c8a15e]/50 transition-all duration-500">
          <div className="relative w-full h-[360px] overflow-hidden bg-black">
            <video
              autoPlay
              loop
              muted
              playsInline
              onClick={(e) => toggleMute("music", e)}
              className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-700"
            >
              <source src="/videos/musik1.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/30 pointer-events-none" />
            <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none">
              <span className="px-3 py-1 rounded-none bg-black/75 backdrop-blur-md text-[11px] font-mono text-[#c8a15e] border border-white/10">
                01 / AUDIO
              </span>
              <span className="px-3 py-1 rounded-none bg-black/75 backdrop-blur-md text-[11px] text-white/80 border border-white/10">
                {mutedVideos.music ? "Klik suara" : "Suara aktif"}
              </span>
            </div>
          </div>

          <div className="p-7 flex flex-col flex-grow">
            <h3 className="text-2xl font-black uppercase tracking-wide text-white mb-3">
              Music Production
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6 flex-grow">
              Pembuatan lagu orisinal, beat making, recording, hingga proses
              mixing & mastering yang dirancang untuk memperkuat emosi karya.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Beat Making", "Recording", "Mixing & Mastering"].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-none bg-white/5 text-neutral-300 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href="/audio"
              className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-bold uppercase tracking-widest text-[#c8a15e] hover:text-white transition-colors"
            >
              <span>Jelajahi Musik</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* 02. Design & Merchandise */}
        <div className="gsap-fade-up group bg-neutral-900/60 border border-white/10 rounded-none overflow-hidden flex flex-col hover:border-[#c8a15e]/50 transition-all duration-500">
          <div className="relative w-full h-[360px] grid grid-cols-2 gap-1 bg-black overflow-hidden">
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src="/images/baju1.jpg"
                alt="Design Renjana"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src="/images/baju2.jpg"
                alt="Merchandise Renjana"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/30 pointer-events-none" />
            <div className="absolute top-4 left-4 pointer-events-none">
              <span className="px-3 py-1 rounded-none bg-black/75 backdrop-blur-md text-[11px] font-mono text-[#c8a15e] border border-white/10">
                02 / APPAREL & DESIGN
              </span>
            </div>
          </div>

          <div className="p-7 flex flex-col flex-grow">
            <h3 className="text-2xl font-black uppercase tracking-wide text-white mb-3">
              Design & Merchandise
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6 flex-grow">
              Identitas gaya dan <i>statement</i> visual dari katalog kami.
              T-Shirt eksklusif, desain grafis, dan aksesoris khas Renjana.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Graphic Design", "Streetwear", "Limited Merch"].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-none bg-white/5 text-neutral-300 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href="/merchandise"
              className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-bold uppercase tracking-widest text-[#c8a15e] hover:text-white transition-colors"
            >
              <span>Katalog Merch</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* 03. Video & Visual */}
        <div className="gsap-fade-up group bg-neutral-900/60 border border-white/10 rounded-none overflow-hidden flex flex-col hover:border-[#c8a15e]/50 transition-all duration-500">
          <div className="relative w-full h-[360px] overflow-hidden bg-black">
            <video
              autoPlay
              loop
              muted
              playsInline
              onClick={(e) => toggleMute("visual", e)}
              className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-700"
            >
              <source src="/videos/video1.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/30 pointer-events-none" />
            <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none">
              <span className="px-3 py-1 rounded-none bg-black/75 backdrop-blur-md text-[11px] font-mono text-[#c8a15e] border border-white/10">
                03 / VISUAL
              </span>
              <span className="px-3 py-1 rounded-none bg-black/75 backdrop-blur-md text-[11px] text-white/80 border border-white/10">
                {mutedVideos.visual ? "Klik suara" : "Suara aktif"}
              </span>
            </div>
          </div>

          <div className="p-7 flex flex-col flex-grow">
            <h3 className="text-2xl font-black uppercase tracking-wide text-white mb-3">
              Video & Visual
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6 flex-grow">
              Fotografi outdoor, wisuda, pre-wedding, hingga pembuatan video
              musik dan konten kreatif dengan sinematografi tajam.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Photography", "Music Video", "Color Grading"].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-none bg-white/5 text-neutral-300 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href="/visual"
              className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-bold uppercase tracking-widest text-[#c8a15e] hover:text-white transition-colors"
            >
              <span>Lihat Karya Visual</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}