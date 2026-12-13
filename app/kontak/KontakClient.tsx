"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RoughArrowLeft,
  RoughButtonCircle,
  RoughUnderline,
} from "@/components/ui/CreativeAccents";

export default function KontakClient() {
  const containerRef = useRef<HTMLDivElement>(null);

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

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-black text-white pt-32 pb-20 px-6 md:px-10 selection:bg-[#c8a15e] selection:text-black"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* HERO HEADER */}
        <div className="mb-24 md:mb-32 flex flex-col items-center text-center gsap-fade">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-4">
            Hubungi Kami
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white mb-8">
            Mari{" "}
            <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
              berdiskusi.
            </span>
          </h1>
          <p className="max-w-2xl text-neutral-400 text-sm md:text-base leading-relaxed">
            Punya ide proyek musik, visual, atau tertarik dengan katalog
            merchandise kami? Mari utarakan gagasan Anda dan ciptakan{" "}
            <RoughUnderline>karya luar biasa</RoughUnderline> bersama Renjana
            Studio.
          </p>
        </div>

        {/* SPLIT LAYOUT KONTAK */}
        <div className="py-20 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 gsap-fade">
          {/* KOLOM KIRI: KONTAK UTAMA & WA */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-neutral-900/40 border border-white/10 rounded-none p-8 md:p-12 hover:border-[#c8a15e]/50 transition-colors">
            <div>
              <span className="text-xs font-bold text-[#c8a15e] uppercase tracking-[0.3em] block mb-3">
                Respon Cepat & Bisnis
              </span>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-6">
                Diskusi{" "}
                <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                  langsung.
                </span>
              </h2>
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-10">
                Kami siap membantu kebutuhan produksi Audio, Visual, maupun
                pemesanan Merchandise. Silakan hubungi kami melalui saluran
                terdekat Anda.
              </p>

              <div className="flex flex-col gap-6">
                {/* Email */}
                <div className="border-b border-white/10 pb-5">
                  <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest block mb-1.5">
                    Email Resmi
                  </span>
                  <a
                    href="mailto:renjanahouse1@gmail.com"
                    className="text-lg md:text-xl font-bold text-white hover:text-[#c8a15e] transition-colors break-all"
                  >
                    renjanahouse1@gmail.com
                  </a>
                </div>

                {/* Nomor WA */}
                <div className="border-b border-white/10 pb-5">
                  <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest block mb-1.5">
                    WhatsApp Studio
                  </span>
                  <a
                    href="https://wa.me/6285259380736"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg md:text-xl font-mono font-bold text-white hover:text-[#c8a15e] transition-colors"
                  >
                    +62 852-5938-0736
                  </a>
                </div>

                {/* Lokasi */}
                <div>
                  <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest block mb-1.5">
                    Basis Studio
                  </span>
                  <p className="text-sm md:text-base font-medium text-neutral-300">
                    Yogyakarta, Indonesia (Melayani Kolaborasi Online & Offline)
                  </p>
                </div>
              </div>
            </div>

            {/* Tombol Langsung WA dengan Coretan Lingkaran */}
            <div className="mt-12 pt-8 border-t border-white/10 flex justify-center sm:justify-start">
              <div className="relative inline-flex items-center justify-center sm:ml-16">
                <RoughArrowLeft />
                <div className="relative group">
                  <RoughButtonCircle />
                  <a
                    href="https://wa.me/6285259380736?text=Halo%20Renjana%20Studio,%20saya%20ingin%20berdiskusi%20mengenai%20proyek/produk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center justify-center px-8 py-4 text-white group-hover:text-[#c8a15e] font-extrabold uppercase tracking-widest text-xs sm:text-sm transition-colors duration-300"
                  >
                    <span>Chat WhatsApp Sekarang</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: SOSIAL MEDIA & KREATOR */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* CARD SOSIAL MEDIA RENJANA */}
            <div className="bg-neutral-900/40 border border-white/10 rounded-none p-8 md:p-10 hover:border-[#c8a15e]/50 transition-colors">
              <span className="text-xs font-bold text-[#c8a15e] uppercase tracking-[0.3em] block mb-3">
                Kanal Resmi
              </span>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-6">
                Renjana{" "}
                <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                  network.
                </span>
              </h3>

              <div className="flex flex-col gap-4">
                {/* Instagram Renjana */}
                <a
                  href="https://www.instagram.com/renjana_renjana/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-5 bg-neutral-950 border border-white/10 rounded-none hover:border-[#c8a15e] hover:bg-neutral-900 transition-all group"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-black uppercase tracking-wider text-white group-hover:text-[#c8a15e] transition-colors">
                      Instagram Studio
                    </span>
                    <span className="text-xs font-mono text-neutral-400 mt-0.5">
                      @renjana_renjana
                    </span>
                  </div>
                  <span className="text-xs text-[#c8a15e] font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    Kunjungi →
                  </span>
                </a>

                {/* YouTube Renjana */}
                <a
                  href="https://www.youtube.com/@RENJANA1402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-5 bg-neutral-950 border border-white/10 rounded-none hover:border-[#c8a15e] hover:bg-neutral-900 transition-all group"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-black uppercase tracking-wider text-white group-hover:text-[#c8a15e] transition-colors">
                      YouTube Channel
                    </span>
                    <span className="text-xs font-mono text-neutral-400 mt-0.5">
                      @RENJANA1402
                    </span>
                  </div>
                  <span className="text-xs text-[#c8a15e] font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    Kunjungi →
                  </span>
                </a>
              </div>
            </div>

            {/* CARD FOUNDER / KREATOR */}
            <div className="bg-neutral-900/40 border border-white/10 rounded-none p-8 md:p-10 hover:border-[#c8a15e]/50 transition-colors flex-grow flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#c8a15e] uppercase tracking-[0.3em] block mb-3">
                  Personal Profile
                </span>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-4">
                  Jefry{" "}
                  <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                    Lamariang.
                  </span>
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                  Terhubung langsung dengan penggagas di balik karya audio dan
                  visual Renjana Studio.
                </p>
              </div>

              <a
                href="https://www.instagram.com/jefrylamariang_/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-neutral-950 border border-white/10 rounded-none hover:border-[#c8a15e] hover:bg-neutral-900 transition-all group"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-black uppercase tracking-wider text-white group-hover:text-[#c8a15e] transition-colors">
                    Instagram Founder
                  </span>
                  <span className="text-xs font-mono text-neutral-400 mt-0.5">
                    @jefrylamariang_
                  </span>
                </div>
                <span className="text-xs text-[#c8a15e] font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                  Kunjungi →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}