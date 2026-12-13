import Image from "next/image";
import React from "react";

export function CircularTextBadge({
  text = "HUBUNGI KAMI • RENJANA STUDIO • YOGYAKARTA • ",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 140 140"
        className="w-full h-full animate-[spin_18s_linear_infinite]"
      >
        <defs>
          <path
            id="renjanaCirclePath"
            d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
          />
        </defs>
        <text
          fill="#c8a15e"
          fontSize="8.6"
          fontWeight="700"
          letterSpacing="1.8px"
          className="uppercase"
        >
          <textPath href="#renjanaCirclePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Logo Renjana di Tengah */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border border-[#c8a15e]/50 bg-black shadow-md group-hover:scale-105 transition-transform duration-300">
          <Image
            src="/images/renjana-logo.jpg"
            alt="Renjana Studio"
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export function RoughUnderline({
  children,
  color = "#c8a15e",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 220 18"
        fill="none"
        preserveAspectRatio="none"
        className="rough-stroke absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none z-0"
      >
        <path
          d="M3 12.5C52 5.5 148 4.2 217 11.2M14 15.5C78 10.5 156 10.2 206 14.8"
          stroke={color}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function RoughHighlight({
  children,
  color = "rgba(200, 161, 94, 0.28)",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span className="relative inline-block px-1.5">
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 300 40"
        fill="none"
        preserveAspectRatio="none"
        className="rough-stroke absolute inset-0 w-full h-full pointer-events-none z-0"
      >
        <path
          d="M4 22C75 16 210 15 296 20M8 29C90 24 220 23 292 27"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function RoughButtonCircle({ color = "#c8a15e" }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      preserveAspectRatio="none"
      className="rough-stroke absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none"
    >
      <path
        d="M22 42C20 16 74 6 125 7C178 8 224 20 222 44C220 68 170 77 116 76C62 75 16 64 26 36C31 22 65 13 112 12"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RoughArrowLeft({ color = "#c8a15e" }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 90 50"
      fill="none"
      className="rough-stroke hidden sm:block w-20 h-12 -ml-24 mr-3 pointer-events-none"
    >
      <path
        d="M4 10C22 34 52 38 82 32M70 22L84 32L72 43"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}