import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

interface ExplorationItem {
  id: number;
  title: string;
  category: string;
  description: string;
  rotation: string; // Tailwind rotation class
  illustration: React.ReactNode;
}

export const Explorations: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const col1Ref = useRef<HTMLDivElement | null>(null);
  const col2Ref = useRef<HTMLDivElement | null>(null);

  const [selectedItem, setSelectedItem] = useState<ExplorationItem | null>(null);

  const items: ExplorationItem[] = [
    {
      id: 1,
      title: "Reaction-Diffusion Patterns",
      category: "Turing Morphogenesis",
      description: "Generative mathematical modeling of natural morphogenesis, creating organic labyrinthine textures and spot arrays modeled in real-time.",
      rotation: "hover:rotate-[-3deg] rotate-[-1deg] md:translate-y-12",
      illustration: (
        <svg className="w-full h-full bg-surface" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="rd-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#89AACC" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#4E85BF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" fill="url(#rd-glow)" />
          {/* Reaction-diffusion labyrinth pattern paths */}
          <path d="M 20 20 Q 40 10 50 30 T 80 40 T 110 30 T 150 50 T 180 20" stroke="#89AACC" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8" />
          <path d="M 30 70 Q 60 90 90 70 T 150 80 T 170 120" stroke="#4E85BF" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.6" />
          <path d="M 40 130 Q 30 170 70 160 T 120 180 T 160 150" stroke="#89AACC" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.75" />
          {/* Scattered Diffusion dots */}
          <circle cx="100" cy="110" r="8" fill="#4E85BF" opacity="0.8" />
          <circle cx="50" cy="100" r="5" fill="#89AACC" />
          <circle cx="150" cy="140" r="6" fill="#89AACC" />
          <circle cx="120" cy="145" r="4" fill="#4E85BF" />
        </svg>
      ),
    },
    {
      id: 2,
      title: "Protein Folding Viz",
      category: "Structural Biochemistry",
      description: "Visual analysis of dynamic 3D molecular protein structures, mapping alpha-helices ribbons and parallel beta-sheets from molecular dynamics files.",
      rotation: "hover:rotate-[4deg] rotate-[2deg]",
      illustration: (
        <svg className="w-full h-full bg-surface" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="helix-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4E85BF" />
              <stop offset="100%" stopColor="#89AACC" />
            </linearGradient>
          </defs>
          {/* Alpha-helix spiral ribbon representation */}
          <path d="M 30 50 C 60 20 80 80 100 50 C 120 20 140 80 160 50 C 180 20 190 60 190 60" fill="none" stroke="url(#helix-grad)" strokeWidth="6" strokeLinecap="round" />
          {/* Beta sheets (flat arrows) */}
          <path d="M 40 120 H 160 L 150 110 M 160 120 L 150 130" stroke="#89AACC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 40 150 H 160 L 150 140 M 160 150 L 150 160" stroke="#89AACC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
          {/* Hydrogen bond connections */}
          <line x1="65" y1="42" x2="65" y2="120" stroke="hsl(var(--stroke))" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="115" y1="42" x2="115" y2="120" stroke="hsl(var(--stroke))" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="150" y1="48" x2="150" y2="150" stroke="hsl(var(--stroke))" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Generative Cell Growth",
      category: "L-System Fractals",
      description: "Organic fractal growth models exploring nature's optimization rules. Simulates biological vascular structures and cell clusters.",
      rotation: "hover:rotate-[-2deg] rotate-[-2deg] md:translate-y-24",
      illustration: (
        <svg className="w-full h-full bg-surface" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          {/* Growing trunk & branches */}
          <line x1="100" y1="180" x2="100" y2="120" stroke="#4E85BF" strokeWidth="4" strokeLinecap="round" />
          <line x1="100" y1="120" x2="70" y2="90" stroke="#4E85BF" strokeWidth="3" strokeLinecap="round" />
          <line x1="100" y1="120" x2="130" y2="90" stroke="#89AACC" strokeWidth="3" strokeLinecap="round" />
          {/* Sub-branches */}
          <line x1="70" y1="90" x2="50" y2="70" stroke="#4E85BF" strokeWidth="2" strokeLinecap="round" />
          <line x1="70" y1="90" x2="85" y2="65" stroke="#89AACC" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="130" y1="90" x2="115" y2="65" stroke="#4E85BF" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="130" y1="90" x2="150" y2="70" stroke="#89AACC" strokeWidth="2" strokeLinecap="round" />
          {/* Cellular leaf nodes */}
          <circle cx="50" cy="70" r="3.5" fill="#89AACC" />
          <circle cx="85" cy="65" r="3" fill="#93C5FD" />
          <circle cx="115" cy="65" r="3" fill="#93C5FD" />
          <circle cx="150" cy="70" r="3.5" fill="#4E85BF" />
        </svg>
      ),
    },
    {
      id: 4,
      title: "Neural Net Heatmap",
      category: "Cognitive AI",
      description: "Interactive visual neural network structure modeling weights, signal nodes, and continuous feed-forward activation gradient paths.",
      rotation: "hover:rotate-[3deg] rotate-[1deg] md:-translate-y-8",
      illustration: (
        <svg className="w-full h-full bg-surface" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="heat" cx="70%" cy="50%" r="40%">
              <stop offset="0%" stopColor="#4E85BF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#89AACC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" fill="url(#heat)" />
          {/* Synapses lines */}
          <line x1="30" y1="50" x2="90" y2="40" stroke="hsl(var(--stroke))" strokeWidth="1" />
          <line x1="30" y1="100" x2="90" y2="40" stroke="#4E85BF" strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="30" y1="150" x2="90" y2="100" stroke="hsl(var(--stroke))" strokeWidth="1" />
          <line x1="90" y1="40" x2="160" y2="80" stroke="#89AACC" strokeWidth="2" />
          <line x1="90" y1="100" x2="160" y2="80" stroke="hsl(var(--stroke))" strokeWidth="1" />
          <line x1="90" y1="160" x2="160" y2="140" stroke="#4E85BF" strokeWidth="1" />
          {/* Nodes */}
          <circle cx="30" cy="50" r="4" fill="#4E85BF" />
          <circle cx="30" cy="100" r="4" fill="#89AACC" />
          <circle cx="30" cy="150" r="4" fill="#4E85BF" />
          <circle cx="90" cy="40" r="5" fill="#89AACC" />
          <circle cx="90" cy="100" r="5" fill="#93C5FD" />
          <circle cx="90" cy="160" r="5" fill="#4E85BF" />
          <circle cx="160" cy="80" r="6" fill="#89AACC" />
          <circle cx="160" cy="140" r="6" fill="#4E85BF" />
        </svg>
      ),
    },
    {
      id: 5,
      title: "Ecosystem Simulation",
      category: "Population Dynamics",
      description: "Agent-based modeling of ecological ecosystems, displaying kinetic orbits of biological actors and food-web dependencies.",
      rotation: "hover:rotate-[-4deg] rotate-[2deg] md:translate-y-12",
      illustration: (
        <svg className="w-full h-full bg-surface" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          {/* Orbits */}
          <circle cx="100" cy="100" r="70" stroke="hsl(var(--stroke))" strokeWidth="0.8" fill="none" />
          <circle cx="100" cy="100" r="45" stroke="hsl(var(--stroke))" strokeWidth="0.8" strokeDasharray="3 3" fill="none" />
          {/* Prey predators vectors */}
          <circle cx="100" cy="100" r="8" fill="#4E85BF" opacity="0.3" />
          <circle cx="100" cy="100" r="3" fill="#89AACC" />
          <circle cx="145" cy="65" r="5" fill="#4E85BF" />
          <circle cx="60" cy="120" r="4" fill="#89AACC" />
          <circle cx="120" cy="160" r="3.5" fill="#93C5FD" />
          {/* Direction rays */}
          <line x1="145" y1="65" x2="160" y2="50" stroke="#89AACC" strokeWidth="1" strokeLinecap="round" />
          <line x1="60" y1="120" x2="45" y2="135" stroke="#4E85BF" strokeWidth="1" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 6,
      title: "DNA Sequence Art",
      category: "Genomics Synthesis",
      description: "A gorgeous modern visual representation of genetic nucleotide pairings, turning DNA strands into dynamic pixelated barcode profiles.",
      rotation: "hover:rotate-[3deg] rotate-[-1deg]",
      illustration: (
        <svg className="w-full h-full bg-surface" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          {/* Barcode blocks for bases A, T, C, G */}
          <rect x="20" y="30" width="8" height="140" fill="#4E85BF" rx="1" />
          <rect x="34" y="50" width="12" height="100" fill="#89AACC" rx="1.5" />
          <rect x="52" y="20" width="4" height="160" fill="hsl(var(--stroke))" rx="0.5" />
          <rect x="62" y="40" width="16" height="120" fill="#89AACC" rx="2" />
          <rect x="84" y="60" width="6" height="80" fill="#4E85BF" rx="1" />
          <rect x="96" y="30" width="14" height="140" fill="hsl(var(--stroke))" rx="2" />
          <rect x="116" y="20" width="8" height="160" fill="#4E85BF" rx="1" />
          <rect x="130" y="50" width="18" height="100" fill="#89AACC" rx="2" />
          <rect x="154" y="40" width="5" height="120" fill="hsl(var(--stroke))" rx="1" />
          <rect x="165" y="30" width="15" height="140" fill="#4E85BF" rx="2" opacity="0.7" />
        </svg>
      ),
    },
  ];

  // GSAP Pinning and Dual Column Parallax Scroll Effect
  useEffect(() => {
    // Pinning the left center info box
    const pinTrigger = ScrollTrigger.create({
      trigger: sectionRef.current!,
      start: "top top",
      end: "bottom bottom",
      pin: pinRef.current!,
      pinSpacing: false,
    });

    // Column 1 scrolls upwards slightly faster
    const col1Anim = gsap.fromTo(
      col1Ref.current!,
      { y: 150 },
      {
        y: -150,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      }
    );

    // Column 2 scrolls downwards slightly slower / in opposite
    const col2Anim = gsap.fromTo(
      col2Ref.current!,
      { y: -150 },
      {
        y: 150,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      }
    );

    return () => {
      pinTrigger.kill();
      col1Anim.scrollTrigger?.kill();
      col2Anim.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="explorations"
      className="relative w-full min-h-[220vh] md:min-h-[300vh] bg-bg flex flex-col justify-start items-center overflow-hidden py-24 select-none"
    >
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(78,133,191,0.03)_0%,transparent_70%)] pointer-events-none" />

      {/* Layer 1: Pinned Center Text */}
      <div ref={pinRef} className="absolute inset-x-0 top-0 h-screen flex items-center justify-center pointer-events-none z-10 px-6">
        <div className="max-w-md text-center flex flex-col items-center pointer-events-auto bg-bg/10 backdrop-blur-[1px] p-6 rounded-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-body">Explorations</span>
            <span className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-text-primary mb-4 font-body">
            Visual <span className="font-display italic text-text-primary/95">playground</span>
          </h2>
          <p className="text-xs md:text-sm text-muted font-light leading-relaxed mb-8">
            Experiments in data visualization, generative art, and biological pattern rendering.
          </p>

          <a
            href="https://github.com/jeetydv5"
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            data-cursor-text="GITHUB"
            className="group relative rounded-full text-xs font-semibold px-6 py-3 bg-surface border border-stroke transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 hover:border-transparent text-text-primary cursor-pointer"
          >
            {/* Accent gradient border on hover */}
            <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient p-[1px] transition-opacity duration-300">
              <span className="block w-full h-full bg-surface rounded-full" />
            </span>
            <span className="relative z-10 flex items-center gap-1.5">
              github.com/jeetydv5 <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">↗</span>
            </span>
          </a>
        </div>
      </div>

      {/* Layer 2: Dual Parallax Columns */}
      <div className="relative z-20 w-full max-w-[1000px] lg:max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-2 gap-8 md:gap-24 pt-48 pb-96">
        {/* Column 1 (Left side, items: 0, 2, 4) */}
        <div ref={col1Ref} className="flex flex-col gap-12 md:gap-32">
          {[items[0], items[2], items[4]].map((item) => (
            <motion.div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              data-cursor-text="PLAY"
              className={`group relative aspect-square w-full max-w-[300px] bg-surface rounded-3xl overflow-hidden border border-stroke shadow-2xl shadow-black/50 cursor-pointer transition-transform duration-500 ${item.rotation}`}
            >
              {/* Halftone filter */}
              <div className="absolute inset-0 halftone-overlay opacity-10 pointer-events-none z-20 mix-blend-overlay" />
              {/* Visual illustration */}
              {item.illustration}
              {/* Text tag overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 flex flex-col justify-end p-5">
                <span className="text-[9px] uppercase tracking-widest text-[#89AACC] font-semibold">{item.category}</span>
                <h4 className="text-sm font-medium text-text-primary mt-1 font-body">{item.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Column 2 (Right side, items: 1, 3, 5) */}
        <div ref={col2Ref} className="flex flex-col gap-12 md:gap-32 pt-24 md:pt-48">
          {[items[1], items[3], items[5]].map((item) => (
            <motion.div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              data-cursor-text="PLAY"
              className={`group relative aspect-square w-full max-w-[300px] bg-surface rounded-3xl overflow-hidden border border-stroke shadow-2xl shadow-black/50 cursor-pointer transition-transform duration-500 ${item.rotation}`}
            >
              {/* Halftone filter */}
              <div className="absolute inset-0 halftone-overlay opacity-10 pointer-events-none z-20 mix-blend-overlay" />
              {/* Visual illustration */}
              {item.illustration}
              {/* Text tag overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 flex flex-col justify-end p-5">
                <span className="text-[9px] uppercase tracking-widest text-[#89AACC] font-semibold">{item.category}</span>
                <h4 className="text-sm font-medium text-text-primary mt-1 font-body">{item.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-bg/90 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
              className="relative w-full max-w-2xl bg-surface/90 border border-stroke rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col md:flex-row"
            >
              {/* Left Column (High-res Visual) */}
              <div className="w-full md:w-1/2 aspect-square bg-bg flex items-center justify-center border-b md:border-b-0 md:border-r border-stroke">
                {selectedItem.illustration}
              </div>

              {/* Right Column (Descriptions) */}
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#89AACC] font-semibold">
                        {selectedItem.category}
                      </span>
                      <h3 className="text-xl md:text-2xl font-medium tracking-tight text-text-primary font-body mt-1">
                        {selectedItem.title}
                      </h3>
                    </div>
                    {/* Close button */}
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="w-8 h-8 rounded-full border border-stroke text-muted hover:text-text-primary hover:border-text-primary flex items-center justify-center transition-colors duration-300"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-xs md:text-sm text-muted font-light leading-relaxed mb-6">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="mt-4">
                  <a
                    href="https://github.com/jeetydv5"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    data-cursor-text="GITHUB"
                    className="group relative rounded-full text-xs font-semibold px-5 py-2.5 bg-text-primary text-bg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-1.5 hover:bg-bg hover:text-text-primary cursor-pointer"
                  >
                    {/* Accent gradient border on hover */}
                    <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient p-[1px] transition-opacity duration-300">
                      <span className="block w-full h-full bg-bg rounded-full" />
                    </span>
                    <span className="relative z-10">Inspect Code ↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
