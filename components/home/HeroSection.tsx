import { RoughUnderline } from "@/components/ui/CreativeAccents";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden px-4">
      <div className="absolute z-0 w-full max-w-4xl h-[50vh] md:h-[65vh] overflow-hidden opacity-50">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/renjana-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-center flex flex-col items-center">
        <h2 className="hero-elem text-xs md:text-sm font-bold tracking-[0.4em] uppercase mb-4 text-neutral-400">
          Karya Suara, Visual & Gaya
        </h2>
        <h1 className="hero-elem text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-wider mb-6 text-[#c8a15e] drop-shadow-lg">
          Renjana Studio
        </h1>
        <p className="hero-elem max-w-lg text-neutral-300 mb-10 text-sm md:text-base leading-relaxed">
          Menyajikan harmoni melalui{" "}
          <RoughUnderline>komposisi musik</RoughUnderline>, arahan{" "}
          <RoughUnderline>visual sinematik</RoughUnderline>, dan{" "}
          <RoughUnderline>desain katalog pakaian</RoughUnderline> yang
          merepresentasikan seni.
        </p>
      </div>
    </section>
  );
}