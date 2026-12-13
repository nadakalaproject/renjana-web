import Image from "next/image";
import Link from "next/link";

interface WorkItem {
  _id: string;
  _type: string;
  title: string;
  imageUrl?: string;
}

export default function ShowcaseSection({
  validWorks,
}: {
  validWorks: WorkItem[];
}) {
  const repeatedWorks = [
    ...validWorks,
    ...validWorks,
    ...validWorks,
    ...validWorks,
  ];

  return (
    <section className="py-20 overflow-hidden relative border-t border-white/10">
      <div className="px-6 md:px-10 max-w-[1400px] mx-auto mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 gsap-fade-up">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#c8a15e] block mb-3">
            04 / Arsip Visual
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
            Galeri{" "}
            <span className="font-[family-name:var(--font-playfair)] italic font-normal lowercase text-[#c8a15e]">
              karya.
            </span>
          </h2>
        </div>
        <Link
          href="/visual"
          className="px-7 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#c8a15e] transition-colors w-max"
        >
          See Details →
        </Link>
      </div>

      {validWorks.length > 0 ? (
        <div className="flex flex-col gap-1.5 mt-10 w-full">
          {/* Baris Atas */}
          <div className="w-full overflow-hidden flex">
            <div className="animate-slide-left gap-1.5 pr-1.5">
              {repeatedWorks.map((item, index) => (
                <Link
                  key={`top-${index}`}
                  href="/visual"
                  aria-label={`Lihat ${item.title || "Karya Renjana"} di halaman Visual`}
                  className="block w-[260px] h-[260px] md:w-[340px] md:h-[340px] shrink-0 relative rounded-none overflow-hidden group bg-neutral-900"
                >
                  <Image
                    src={item.imageUrl!}
                    alt={item.title || "Karya Renjana"}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105 cursor-pointer"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Baris Bawah */}
          <div className="w-full overflow-hidden flex">
            <div className="animate-slide-right gap-1.5 pr-1.5">
              {repeatedWorks.map((item, index) => (
                <Link
                  key={`bottom-${index}`}
                  href="/visual"
                  aria-label={`Lihat ${item.title || "Karya Renjana"} di halaman Visual`}
                  className="block w-[260px] h-[260px] md:w-[340px] md:h-[340px] shrink-0 relative rounded-none overflow-hidden group bg-neutral-900"
                >
                  <Image
                    src={item.imageUrl!}
                    alt={item.title || "Karya Renjana"}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105 cursor-pointer"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center text-neutral-500 text-sm italic py-10">
          Memuat katalog...
        </p>
      )}
    </section>
  );
}