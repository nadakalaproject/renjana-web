"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircularTextBadge } from "@/components/ui/CreativeAccents";

export default function FloatingContactBadge() {
  const pathname = usePathname();

  // Jangan tampilkan di halaman admin Sanity (/studio) atau saat sudah berada di /kontak
  if (pathname?.startsWith("/studio") || pathname === "/kontak") {
    return null;
  }

  return (
    <Link
      href="/kontak"
      aria-label="Hubungi Renjana Studio"
      title="Hubungi Kami"
      className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-40 group rounded-full bg-black/85 backdrop-blur-md p-1.5 border border-[#c8a15e]/35 shadow-2xl shadow-black/70 hover:border-[#c8a15e] hover:scale-105 transition-all duration-300"
    >
      <CircularTextBadge text="HUBUNGI KAMI • RENJANA STUDIO • YOGYAKARTA, ID •" />
    </Link>
  );
}