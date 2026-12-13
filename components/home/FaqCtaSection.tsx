"use client";

import Link from "next/link";
import { useState } from "react";
import {
  RoughArrowLeft,
  RoughButtonCircle,
} from "@/components/ui/CreativeAccents";

const FAQ_ITEMS = [
  {
    question: "Layanan apa saja yang bisa dikerjakan di Renjana Studio?",
    answer:
      "Kami menangani tiga lini utama: Audio (pembuatan lagu dari nol, beat making, recording vokal/instrumen, mixing & mastering), Visual (foto wisuda, pre-wedding, foto produk/brand, desain grafis, video musik, hingga video kreatif), serta lini Merchandise & Apparel.",
  },
  {
    question:
      "Apakah bisa bekerja sama secara online/remote dari luar Yogyakarta?",
    answer:
      "Bisa. Untuk produksi musik (beat making, aransemen, mixing & mastering), desain grafis, maupun editing video, seluruh proses diskusi, pengiriman file mentah, hingga revisi bisa dilakukan secara online.",
  },
  {
    question: "Bagaimana alur pemesanan dan sistem revisinya?",
    answer:
      "Dimulai dari diskusi konsep via halaman Kontak atau WhatsApp, penentuan paket & jadwal produksi, pembayaran DP, proses eksekusi karya, hingga preview. Setiap paket sudah termasuk kuota revisi agar hasil akhir sesuai karakter yang diinginkan.",
  },
  {
    question: "Berapa lama estimasi pengerjaan satu proyek?",
    answer:
      "Tergantung kompleksitas proyek. Untuk mixing/mastering atau editing foto umumnya 2–5 hari kerja, sedangkan produksi lagu penuh atau video musik berkisar antara 1–3 minggu.",
  },
];

export default function FaqCtaSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* FAQ Section */}
      <section className="py-20 px-6 md:px-10 max-w-4xl mx-auto border-t border-white/10">
        <div className="text-center mb-14 gsap-fade-up">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-3">
            05 / Informasi
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
            Pertanyaan{" "}
            <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
              umum.
            </span>
          </h2>
        </div>

        <div className="flex flex-col gap-4 gsap-fade-up">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "bg-neutral-900/90 border-[#c8a15e]/60"
                    : "bg-neutral-900/40 border-white/10 hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-sm md:text-base font-bold text-white">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#c8a15e] text-[#c8a15e]"
                        : "border-white/20 text-neutral-400"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Kontainer Animasi Smooth Expand / Collapse */}
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-6 pb-6 text-sm text-neutral-300 leading-relaxed border-t border-white/5 pt-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "translate-y-0" : "-translate-y-2"
                      }`}
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-6 md:px-10 max-w-5xl mx-auto mb-12">
        <div className="gsap-fade-up bg-neutral-900/80 border border-white/10 p-10 md:p-16 rounded-[2.5rem] text-center relative overflow-hidden">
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
              Kami selalu terbuka untuk merespons ide kreatif Anda. Mari duduk
              bersama berdiskusi dan wujudkan karya nyata bersama Renjana
              Studio.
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
    </>
  );
}