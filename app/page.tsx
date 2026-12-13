"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { client } from "@/sanity/lib/client";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import VideoArcSection, {
  VideoWorkItem,
} from "@/components/home/VideoArcSection";
import ShowcaseSection from "@/components/home/ShowcaseSection";
import FaqCtaSection from "@/components/home/FaqCtaSection";

export default function Home() {
  const [videoWorks, setVideoWorks] = useState<VideoWorkItem[]>([]);
  const [allWorks, setAllWorks] = useState<any[]>([]);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Ambil khusus _type == "visual" yang memiliki videoUpload atau youtubeUrl
        const queryVideos = `*[_type == "visual" && (defined(videoUpload.asset) || defined(youtubeUrl))] | order(_createdAt desc)[0...12] {
          _id,
          title,
          "subtitle": coalesce(type, "Visual Production"),
          "uploadedVideoUrl": videoUpload.asset->url,
          youtubeUrl,
          "thumbnailUrl": coverImage.asset->url
        }`;

        const queryAll = `*[_type in ["audio", "visual"]] | order(_createdAt desc)[0...16] {
          _id,
          _type,
          title,
          "imageUrl": coverImage.asset->url
        }`;

        const [videos, all] = await Promise.all([
          client.fetch(queryVideos),
          client.fetch(queryAll),
        ]);

        setVideoWorks(videos || []);
        setAllWorks(all || []);
        setTimeout(() => ScrollTrigger.refresh(), 300);
      } catch (error) {
        console.error("Gagal mengambil data dari Sanity:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".hero-elem", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.utils.toArray(".gsap-fade-up").forEach((el: any) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none none",
          },
          y: 45,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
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
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const validWorks = allWorks.filter((item) => item.imageUrl);

  return (
    <main
      ref={mainRef}
      className="min-h-screen bg-black text-white font-sans relative selection:bg-[#c8a15e] selection:text-black"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        @keyframes slide-left { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        @keyframes slide-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0%); } }
        .animate-marquee { display: flex; width: max-content; animation: marquee 28s linear infinite; }
        .animate-slide-left { display: flex; width: max-content; animation: slide-left 38s linear infinite; }
        .animate-slide-right { display: flex; width: max-content; animation: slide-right 38s linear infinite; }
        .animate-slide-left:hover, .animate-slide-right:hover { animation-play-state: paused; }
      `,
        }}
      />

      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <VideoArcSection videos={videoWorks} />
      <ShowcaseSection validWorks={validWorks} />
      <FaqCtaSection />
    </main>
  );
}