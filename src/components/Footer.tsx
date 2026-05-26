import React, { useEffect, useRef } from "react";
import Hls from "hls.js";
import gsap from "gsap";

export const Footer: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  // Background HLS Video configuration (Flipped vertically)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const streamUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((e) => console.log("Footer video blocked:", e));
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = streamUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((e) => console.log("Footer video blocked:", e));
      });
    }
  }, []);

  // GSAP Infinite Horizontal Marquee Animation
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    // xPercent: -50 creates a perfect loop for duplicated texts
    const anim = gsap.to(marquee, {
      xPercent: -50,
      ease: "none",
      duration: 35,
      repeat: -1,
    });

    return () => {
      anim.kill();
    };
  }, []);

  const repeatedText = Array(20)
    .fill("BUILDING AT THE EDGE OF BIOLOGY AND CODE • ")
    .join("");

  return (
    <footer className="relative w-full bg-bg pt-20 md:pt-28 pb-8 md:pb-12 overflow-hidden select-none">
      {/* Background Flipped HLS Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-bg">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover scale-y-[-1] opacity-20 pointer-events-none"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none" />
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent z-25 pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-30 flex flex-col items-center justify-between min-h-[50vh] max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Marquee Row */}
        <div className="w-screen overflow-hidden border-t border-b border-stroke/40 py-5 select-none pointer-events-none mb-12">
          <div
            ref={marqueeRef}
            className="inline-block whitespace-nowrap text-[10px] md:text-xs text-muted/30 uppercase tracking-[0.25em] font-body"
          >
            {repeatedText}
          </div>
        </div>

        {/* CTA Area */}
        <div className="flex-1 flex flex-col items-center justify-center text-center max-w-lg mb-16">
          <span className="text-[10px] text-muted font-body uppercase tracking-[0.3em] mb-4">
            Get in touch
          </span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-text-primary mb-8 font-body">
            Let&apos;s build something <span className="font-display italic text-text-primary/95">extraordinary</span>
          </h2>

          {/* Email button */}
          <a
            href="mailto:hello@jeetyadav.com"
            data-magnetic
            data-cursor-text="HELLO"
            className="group relative rounded-full text-sm font-semibold px-8 py-4 bg-bg border border-stroke transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center hover:border-transparent text-text-primary font-body cursor-pointer"
          >
            {/* Accent gradient border on hover */}
            <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient p-[1px] transition-opacity duration-300">
              <span className="block w-full h-full bg-bg rounded-full" />
            </span>
            <span className="relative z-10 flex items-center gap-2">
              hello@jeetyadav.com <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </span>
          </a>
        </div>

        {/* Footer Bar */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 border-t border-stroke/40 pt-8 mt-12 w-full font-body text-xs text-muted">
          {/* Status lamp */}
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span>Open to research collabs &amp; internships</span>
          </div>

          {/* Social Anchors */}
          <div className="flex items-center gap-6">
            <a
              href="https://x.com/jeetydv5"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              data-cursor-text="TWITTER"
              className="hover:text-text-primary transition-colors duration-300 cursor-pointer"
            >
              Twitter
            </a>
            <a
              href="https://linkedin.com/in/jeetydv5"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              data-cursor-text="LINKEDIN"
              className="hover:text-text-primary transition-colors duration-300 cursor-pointer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/jeetydv5"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              data-cursor-text="GITHUB"
              className="hover:text-text-primary transition-colors duration-300 cursor-pointer"
            >
              GitHub
            </a>
          </div>

          {/* Copyright */}
          <div>
            <span>&copy; {new Date().getFullYear()} Jeet Yadav. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
