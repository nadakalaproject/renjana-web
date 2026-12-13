import Image from "next/image";
import Link from "next/link";
import { RoughHighlight } from "@/components/ui/CreativeAccents";

export default function AboutSection() {
  return (
    <>
      {/* Pita Marquee Pemisah */}
      <div className="w-full bg-[#c8a15e] text-black py-3 overflow-hidden border-y border-black/20 select-none">
        <div className="animate-marquee flex items-center gap-8 text-xs font-black uppercase tracking-[0.25em]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 shrink-0">
              <span>Music Production</span>
              <span>✦</span>
              <span>Mixing & Mastering</span>
              <span>✦</span>
              <span>Outdoor Photography</span>
              <span>✦</span>
              <span>Music Video</span>
              <span>✦</span>
              <span>Exclusive Apparel</span>
              <span>✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section Tentang */}
      <section className="w-full bg-[#F5F3EF] text-neutral-900 py-20 md:py-28 px-6 md:px-12 relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-center gsap-fade-up">
            <div className="relative p-4 bg-white shadow-xl border border-black/10 -rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="relative w-52 sm:w-60 aspect-square overflow-hidden bg-neutral-100">
                <Image
                  src="/images/renjana-logo.jpg"
                  alt="Renjana Studio Profile"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="pt-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-500">
                <span>EST. RENJANA</span>
                <span>YK / ID</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-start gsap-fade-up">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#9e7b3e] mb-3">
              01 / Tentang Kami
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-neutral-900 leading-tight mb-6">
              Menerjemahkan Ide & Emosi Menjadi{" "}
              <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#9e7b3e]">
                karya nyata.
              </span>
            </h2>

            <p className="text-neutral-700 text-sm md:text-base leading-relaxed mb-4">
              Renjana Studio adalah wadah kreatif yang berfokus pada eksplorasi
              audio dan visual. Mulai dari produksi musik—seperti pembuatan lagu,
              meracik <i>beat</i>, proses rekaman, hingga tahap mixing.
            </p>
            <p className="text-neutral-700 text-sm md:text-base leading-relaxed mb-8">
              Di lini visual, kami mengeksekusi produksi foto dan <i>editing</i>{" "}
              (wisuda, pre-wedding, foto brand, dan desain), serta produksi
              video musik dan konten kreatif. Lebih dari sekadar studio, Renjana
              juga menghadirkan identitas gaya melalui lini <i>merchandise</i>{" "}
              eksklusif kami.
            </p>

            <div className="mb-8 py-4 border-y border-black/10">
              <p className="font-[family-name:var(--font-playfair)] italic text-xl md:text-2xl text-neutral-900">
                &ldquo;
                <RoughHighlight>
                  Dari Adonara dan sekarang di Yogyakarta
                </RoughHighlight>
                &rdquo;
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="https://www.instagram.com/renjana_renjana/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-black/20 hover:bg-black hover:text-white transition-all duration-300 text-xs font-bold uppercase tracking-wider"
              >
                @renjana
              </Link>
              <Link
                href="https://www.instagram.com/jefrylamariang_/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-black/20 hover:bg-black hover:text-white transition-all duration-300 text-xs font-bold uppercase tracking-wider"
              >
                @jefrylamariang_
              </Link>
              <Link
                href="https://www.youtube.com/@RENJANA1402"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-black/20 hover:bg-black hover:text-white transition-all duration-300 text-xs font-bold uppercase tracking-wider"
              >
                YouTube RENJANA
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}