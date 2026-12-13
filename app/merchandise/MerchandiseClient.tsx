"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RoughArrowLeft,
  RoughButtonCircle,
  RoughUnderline,
} from "@/components/ui/CreativeAccents";

const INITIAL_MERCH_LIMIT = 12; // 3 baris x 4 kolom

export default function MerchandiseClient({
  sanityMerchKatalog,
}: {
  sanityMerchKatalog: any[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);
  const [isFullImageOpen, setIsFullImageOpen] = useState<boolean>(false);
  const [showAllMerch, setShowAllMerch] = useState(false);

  const steps = [
    {
      step: "01",
      title: "Pilih Produk",
      desc: "Jelajahi etalase produk merchandise orisinal Renjana Studio dan pilih item yang Anda minati.",
    },
    {
      step: "02",
      title: "Konfirmasi via WA",
      desc: "Klik produk untuk menghubungi WhatsApp kami. Tanyakan ketersediaan stok dan detail ukuran produk.",
    },
    {
      step: "03",
      title: "Pembayaran & Kirim",
      desc: "Lakukan transaksi sesuai arahan admin dan produk siap dikirimkan langsung ke alamat Anda.",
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

  const getWaLink = (productName?: string) => {
    const phone = "6285259380736";
    const text = productName
      ? `Halo Renjana Studio, saya berminat membeli merchandise: *${productName}*. Apakah stok masih tersedia?`
      : `Halo Renjana Studio, saya berminat membeli merchandise Anda. Boleh minta informasi produk dan stoknya?`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const merchList = sanityMerchKatalog || [];
  const displayedMerch = showAllMerch
    ? merchList
    : merchList.slice(0, INITIAL_MERCH_LIMIT);

  const handleToggleMerch = () => {
    setShowAllMerch((prev) => !prev);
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
            Apparel & Goods
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white mb-8">
            Rilisan{" "}
            <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
              merchandise.
            </span>
          </h1>
          <p className="max-w-2xl text-neutral-400 text-sm md:text-base leading-relaxed">
            Rilisan barang cetak dan sandang resmi dari Renjana Studio. Dirancang
            khusus dengan{" "}
            <RoughUnderline>estetika visual</RoughUnderline> khas studio untuk
            melengkapi gaya harian Anda.
          </p>
        </div>

        {/* SECTION TAHAP PEMBELIAN */}
        <div className="py-20 border-t border-white/10 flex flex-col lg:flex-row items-start gap-12 lg:gap-16 gsap-fade">
          <div className="lg:w-1/3 shrink-0 w-full">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-3">
              Alur Order
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
              Cara{" "}
              <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                pemesanan.
              </span>
            </h2>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {steps.map((item) => (
              <div
                key={item.step}
                className="bg-neutral-900/40 border border-white/10 p-7 hover:border-[#c8a15e]/60 hover:bg-neutral-900/80 transition-all duration-300 group"
              >
                <span className="text-xs font-mono text-[#c8a15e] uppercase mb-4 block">
                  / Tahap {item.step}
                </span>
                <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-[#c8a15e] transition-colors mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION KATALOG MERCHANDISE (MAKS 12 ITEM / 3 BARIS DI AWAL) */}
        <div className="py-20 border-t border-white/10 gsap-fade">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-3">
                Katalog Resmi
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
                Etalase{" "}
                <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                  produk.
                </span>
              </h2>
            </div>

            <p className="text-xs font-mono text-neutral-400">
              Klik gambar produk untuk melihat foto lengkap & detail ukuran
            </p>
          </div>

          {merchList.length === 0 ? (
            <p className="text-neutral-500 text-sm italic">
              Belum ada produk merchandise yang diunggah.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {displayedMerch.map((item: any) => {
                  const images = item.images || [];
                  const coverImg =
                    images.length > 0 ? images[0] : "/images/renjana-logo.jpg";
                  const secondImg = images.length > 1 ? images[1] : null;

                  return (
                    <div
                      key={item._id}
                      className="flex flex-col group cursor-pointer"
                      onClick={() => {
                        setSelectedProduct(item);
                        setActiveImgIndex(0);
                      }}
                    >
                      <div className="relative w-full aspect-square mb-4 pt-2 pr-2">
                        {secondImg && (
                          <div className="absolute inset-0 translate-x-2 -translate-y-2 rotate-2 rounded-none overflow-hidden border border-white/10 bg-neutral-900 opacity-60 group-hover:rotate-4 group-hover:translate-x-3 transition-all duration-500">
                            <Image
                              src={secondImg}
                              alt="Secondary View"
                              fill
                              sizes="(max-width: 768px) 100vw, 25vw"
                              className="object-cover"
                            />
                          </div>
                        )}

                        <div className="relative z-10 w-full h-full bg-neutral-950 overflow-hidden rounded-none border border-white/10 group-hover:border-[#c8a15e]/50 transition-colors">
                          <Image
                            src={coverImg}
                            alt={item.title || "Merch Cover"}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                          />
                          {item.status && (
                            <span className="absolute top-3 right-3 z-20 bg-black/85 backdrop-blur-md text-[#c8a15e] text-[10px] font-mono font-bold uppercase px-2.5 py-1 border border-[#c8a15e]/30">
                              {item.status}
                            </span>
                          )}
                          {images.length > 1 && (
                            <span className="absolute bottom-3 left-3 z-20 bg-black/80 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-0.5 border border-white/10">
                              +{images.length - 1} foto
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 z-10">
                        <h3 className="text-lg font-bold text-white group-hover:text-[#c8a15e] transition-colors line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-[#c8a15e] text-sm font-mono font-semibold">
                          {item.price}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {merchList.length > INITIAL_MERCH_LIMIT && (
                <div className="mt-14 flex justify-center">
                  <button
                    type="button"
                    onClick={handleToggleMerch}
                    className="px-8 py-3.5 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#c8a15e] hover:text-black hover:border-[#c8a15e] transition-all duration-300 cursor-pointer"
                  >
                    {showAllMerch
                      ? "Tampilkan Lebih Sedikit ↑"
                      : `Tampilkan Semua (${merchList.length}) ↓`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* SECTION CALL TO ACTION WA (SERAGAM DENGAN HOME) */}
        <section className="py-12 max-w-5xl mx-auto">
          <div className="gsap-fade bg-neutral-900/80 border border-white/10 p-10 md:p-16 rounded-[2.5rem] text-center relative overflow-hidden">
            <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#c8a15e]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-[#c8a15e]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6 text-white">
                Apakah Anda{" "}
                <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
                  berminat?
                </span>
              </h2>
              <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-10">
                Pesan sekarang melalui WhatsApp resmi kami. Tim kami siap
                memberikan informasi detail mengenai ketersediaan stok,
                pembayaran, dan pengiriman.
              </p>

              <div className="relative inline-flex items-center justify-center">
                <RoughArrowLeft />
                <div className="relative group">
                  <RoughButtonCircle />
                  <a
                    href={getWaLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center justify-center px-10 py-4 text-white group-hover:text-[#c8a15e] font-extrabold uppercase tracking-widest text-sm transition-colors duration-300"
                  >
                    <span>Pesan via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* MODAL DETAIL PRODUK */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => {
            setSelectedProduct(null);
            setIsFullImageOpen(false);
          }}
        >
          <div
            className="bg-neutral-950 border border-white/15 rounded-none p-6 md:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative flex flex-col md:flex-row gap-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                setSelectedProduct(null);
                setIsFullImageOpen(false);
              }}
              aria-label="Tutup"
              className="absolute top-4 right-4 text-neutral-400 hover:text-black hover:bg-[#c8a15e] w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-sm font-bold z-10 transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* SISI KIRI: Foto Utama & Thumbnail */}
            <div className="md:w-1/2 flex flex-col gap-4">
              <div
                className="relative w-full aspect-square bg-neutral-900 rounded-none overflow-hidden border border-white/10 cursor-zoom-in group"
                onClick={() => setIsFullImageOpen(true)}
              >
                <Image
                  src={
                    selectedProduct.images?.[activeImgIndex] ||
                    "/images/renjana-logo.jpg"
                  }
                  alt={selectedProduct.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 border border-white/10 opacity-85 group-hover:opacity-100 transition-opacity">
                  Perbesar Foto
                </span>
              </div>

              {selectedProduct.images && selectedProduct.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {selectedProduct.images.map((imgUrl: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIndex(idx)}
                      className={`relative w-16 h-16 shrink-0 rounded-none overflow-hidden border cursor-pointer ${
                        activeImgIndex === idx
                          ? "border-[#c8a15e]"
                          : "border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={imgUrl}
                        alt="Thumbnail"
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* SISI KANAN: Detail & Beli */}
            <div className="md:w-1/2 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#c8a15e] block mb-1">
                  {selectedProduct.status}
                </span>
                <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-2">
                  {selectedProduct.title}
                </h2>
                <p className="text-xl font-mono font-semibold text-[#c8a15e] mb-4">
                  {selectedProduct.price}
                </p>
                <p className="text-sm text-neutral-400 leading-relaxed whitespace-pre-line mb-6">
                  {selectedProduct.description ||
                    "Tidak ada deskripsi tambahan."}
                </p>
              </div>

              <a
                href={getWaLink(selectedProduct.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3.5 bg-[#c8a15e] text-black font-extrabold uppercase tracking-wider text-xs rounded-full hover:bg-white transition-colors mt-4"
              >
                Pesan via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX FULLSCREEN FOTO UTAMA */}
      {isFullImageOpen && selectedProduct && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-lg flex items-center justify-center p-4 md:p-10"
          onClick={() => setIsFullImageOpen(false)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <button
              onClick={() => setIsFullImageOpen(false)}
              className="absolute -top-10 right-0 text-white hover:text-[#c8a15e] text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer"
            >
              ✕ Tutup Pratinjau
            </button>
            <div className="relative w-full h-full">
              <Image
                src={
                  selectedProduct.images?.[activeImgIndex] ||
                  "/images/renjana-logo.jpg"
                }
                alt="Full Size Preview"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}