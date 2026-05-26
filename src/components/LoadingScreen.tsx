import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const WORDS = ["Observe", "Analyze", "Build"];

const BOOT_LOGS = [
  { threshold: 0, text: "SYS // SYNTHESIZING BIO-SYSTEM OPERATIVE ENVIRONMENT..." },
  { threshold: 12, text: "ENGINE // CALIBRATING CELLULAR AUTOMATA GRID MAPS..." },
  { threshold: 28, text: "GENOMICS // ALIGNING NUCLEOTIDE SEQUENCES [A, T, C, G]..." },
  { threshold: 42, text: "NEURAL // INITIALIZING MULTI-LAYER SYNAPSE DYNAMICS..." },
  { threshold: 58, text: "CHEMISTRY // INTERFACING LIGAND-RECEPTOR BINDING SITES..." },
  { threshold: 72, text: "MATH // SOLVING REACTION-DIFFUSION KINETIC EQUATIONS..." },
  { threshold: 85, text: "ORBIT // STABILIZING COLLABORATION & RESEARCH PIPELINES..." },
  { threshold: 96, text: "SYNAPSE // SYSTEM INTEGRATION COMPLETE. BOOT ACTIVE." },
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const duration = 2700; // 2700ms

      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * 100);
      setCount(currentCount);

      // Update word index based on 900ms cycles
      const currentWordIndex = Math.min(Math.floor(elapsed / 900), WORDS.length - 1);
      setWordIndex(currentWordIndex);

      // Dynamically load logs based on counter milestone
      const visibleLogs = BOOT_LOGS.filter((log) => currentCount >= log.threshold).map(
        (log) => log.text
      );
      setLogs(visibleLogs);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        const timeoutId = setTimeout(() => {
          onComplete();
        }, 400);
        return () => clearTimeout(timeoutId);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-6 md:p-12 overflow-hidden select-none font-body">
      {/* Background Tech-Bio Vector Mesh */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
        <svg
          className="w-full h-full stroke-stroke/40 stroke-[0.8] fill-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* Abstract Grid Networks */}
          <path d="M 0 0 L 100 100 M 100 0 L 0 100" />
          <circle cx="50" cy="50" r="32" className="stroke-[#4E85BF] stroke-[0.3]" strokeDasharray="2 2" />
          <circle cx="50" cy="50" r="16" className="stroke-[#89AACC] stroke-[0.5]" />

          {/* Biological Cell Shape */}
          <path
            d="M 45 42 Q 50 37 55 42 T 60 52 T 55 62 T 45 62 T 40 52 Z"
            className="fill-[#89AACC]/5 stroke-[#89AACC] stroke-[0.5] animate-pulse"
          />
        </svg>
      </div>

      {/* Top Left Header */}
      <div className="relative z-10 flex justify-between items-center w-full">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-xs text-muted uppercase tracking-[0.35em] font-mono flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#89AACC] animate-pulse" />
          Jeet Yadav // Bio-System Initialization
        </motion.div>

        <div className="text-[9px] font-mono text-muted/50 tracking-wider">
          SYS_SECURE_MODE: ON
        </div>
      </div>

      {/* Center Rotating Words & Scan Circle */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        {/* Glowing Holographic Scanning Rings */}
        <div className="absolute w-56 h-56 md:w-72 md:h-72 border border-[#89AACC]/10 rounded-full flex items-center justify-center">
          <div className="absolute inset-0 border-t border-r border-[#4E85BF]/40 rounded-full animate-spin [animation-duration:5s]" />
          <div className="absolute inset-3 border-b border-l border-[#89AACC]/20 rounded-full animate-spin [animation-duration:9s] [animation-direction:reverse]" />
          <div className="absolute inset-8 border border-stroke/80 rounded-full stroke-dasharray-[4_4]" />
        </div>

        <div className="h-20 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/95 tracking-wide"
            >
              {WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Terminal Logs & Counter Row */}
      <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-end gap-6 border-t border-stroke/30 pt-6">
        {/* Left Side: Bio-Boot Terminal Logs */}
        <div className="w-full md:w-3/5 h-24 overflow-hidden flex flex-col justify-end font-mono text-[9px] md:text-[10px] text-muted/60 leading-relaxed text-left">
          <div className="flex flex-col gap-1">
            {logs.slice(-4).map((log, idx) => (
              <motion.div
                key={log}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={idx === logs.slice(-4).length - 1 ? "text-[#89AACC] font-semibold" : ""}
              >
                &gt; {log}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Tabular Counter and Loading Bar */}
        <div className="w-full md:w-2/5 flex flex-col gap-4 items-end shrink-0">
          <div className="text-7xl md:text-[6.5rem] font-display text-text-primary tabular-nums tracking-tighter leading-none">
            {String(count).padStart(3, "0")}
          </div>

          {/* Glowing Linear Progress Bar */}
          <div className="relative w-full h-[4px] bg-stroke/60 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 accent-gradient origin-left transition-transform duration-75 ease-out"
              style={{
                transform: `scaleX(${count / 100})`,
                width: "100%",
                boxShadow: "0 0 10px rgba(137, 170, 204, 0.45)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
