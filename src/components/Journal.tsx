import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface JournalEntry {
  id: number;
  title: string;
  readTime: string;
  date: string;
  icon: React.ReactNode;
  summary: string;
  essay: {
    subtitle: string;
    paragraphs: React.ReactNode[];
  };
}

export const Journal: React.FC = () => {
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  const entries: JournalEntry[] = [
    {
      id: 1,
      title: "Why I started writing code in a biology lab",
      readTime: "5 min read",
      date: "Jan 2026",
      icon: (
        <svg className="w-6 h-6 stroke-[#89AACC] stroke-[1.5]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Flask mixed with a terminal cursor */}
          <path d="M9 3h6M10 3v6l-4 8a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3l-4-8V3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 14h8" strokeOpacity="0.5" />
          <path d="M7 17.5h10" strokeOpacity="0.5" />
        </svg>
      ),
      summary: "Notes on automating liquid handlers, discovering bioinformatics pipelines, and realizing that cells are the ultimate programmable hardware.",
      essay: {
        subtitle: "From Pipettes to Python: Bridging the Silicon-Carbon Divide",
        paragraphs: [
          <p key="p1">
            My first week in a wet lab was spent doing serial dilutions manually. It took hours of pipetting colorless liquids into 96-well plates. A single drop of fatigue could ruin a day’s experiments. I immediately wondered: <em>Why are humans executing mechanical loops that silicon and motors can do flawlessly?</em>
          </p>,
          <p key="p2" className="my-4 pl-4 border-l-2 border-[#89AACC] italic text-text-primary/80">
            &ldquo;A biological cell is, at its core, the most sophisticated information processor on Earth. It has digital storage (DNA), transcription compilers (RNA), and chemical outputs (proteins).&rdquo;
          </p>,
          <p key="p3">
            I began by writing simple Python scripts to automate our electronic multichannel pipettes and log our optical density results. What started as simple lab utilities quickly escalated. I discovered that biological datasets are massive, noisy, and beautifully patterned. Writing code allowed me to see these patterns at scale.
          </p>,
          <p key="p4" className="mt-4">
            Instead of viewing code as a separate discipline from biology, I realized they are the same study. Biology is the study of carbon-based software, while computer science is the study of silicon-based software. Interfacing them is where the future of engineering lies.
          </p>
        ]
      }
    },
    {
      id: 2,
      title: "Building a genomics pipeline from scratch (as a student)",
      readTime: "8 min read",
      date: "Mar 2026",
      icon: (
        <svg className="w-6 h-6 stroke-[#4E85BF] stroke-[1.5]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Nested brackets and sequence tree */}
          <path d="M8 6H4v12h4M16 6h4v12h4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 9v6M9 12h6" strokeLinecap="round" />
        </svg>
      ),
      summary: "A deep dive into sequencing alignments, parsing 100GB FASTQ files, and compiling custom rust tools to map raw data.",
      essay: {
        subtitle: "Wrangling the Code of Life: High-Throughput Sequence Orchestration",
        paragraphs: [
          <p key="p1">
            When you receive sequencing data from a lab, it doesn’t look like a neat double helix. It comes in a 100GB FASTQ file containing millions of short, disconnected strings of nucleotide base pairs [A, T, C, G] overlayed with quality scores. To make sense of it, you have to align these fragments to a reference genome.
          </p>,
          <p key="p2">
            Most academic pipelines rely on heavy legacy Bash wrappers running tools like BWA and SAMtools. As an exercise to learn system-level programming, I decided to build a lightweight, multithreaded pipeline engine from scratch using Rust. 
          </p>,
          <p key="p3" className="my-4 pl-4 border-l-2 border-[#4E85BF] italic text-text-primary/80">
            &ldquo;Handling genomic data is a massive spatial search problem. You are matching millions of puzzles pieces against a reference picture composed of 3 billion pixels.&rdquo;
          </p>,
          <p key="p4">
            By building my own mapping algorithm based on the Burrows-Wheeler Transform (BWT) index, I learned how to manage CPU caches and parallelize large memory-mapped operations. Seeing a raw FASTQ file compile into a neat visual chromosome map on my dashboard was the moment I fell in love with bio-computation.
          </p>
        ]
      }
    },
    {
      id: 3,
      title: "What slime mold taught me about distributed systems",
      readTime: "4 min read",
      date: "Apr 2026",
      icon: (
        <svg className="w-6 h-6 stroke-[#89AACC] stroke-[1.5]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Slime mold node branching network */}
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="6" cy="6" r="1.5" />
          <circle cx="18" cy="8" r="1.5" />
          <circle cx="8" cy="18" r="1.5" />
          <circle cx="16" cy="18" r="1.5" />
          <line x1="6.8" y1="6.8" x2="10.2" y2="10.2" strokeLinecap="round" />
          <line x1="16.5" y1="9.2" x2="13.5" y2="10.8" strokeLinecap="round" />
          <line x1="9" y1="16.5" x2="11" y2="13.5" strokeLinecap="round" />
          <line x1="15" y1="16.5" x2="13" y2="13.5" strokeLinecap="round" />
        </svg>
      ),
      summary: "Exploring organic network optimizations of Physarum polycephalum and coding bio-inspired peer-to-peer databases.",
      essay: {
        subtitle: "Physarum Polycephalum: Nature's Master Network Engineer",
        paragraphs: [
          <p key="p1">
            The slime mold <em>Physarum polycephalum</em> is a single-celled organism with no brain, yet it is capable of solving complex maze pathfinding. When placed in an environment with scattered oat flakes (food sources), it extends protoplasmic tubes to connect them. Over time, the network optimizes itself, pruning redundant paths to find the most efficient routing.
          </p>,
          <p key="p2" className="my-4 pl-4 border-l-2 border-[#89AACC] italic text-text-primary/80">
            &ldquo;Slime mold networks balance three critical constraints: path efficiency, cost (tube length), and fault tolerance. They create networks identical to human-designed transit systems at a fraction of the calculation cost.&rdquo;
          </p>,
          <p key="p3">
            I built a 2D agent-based simulation modeling these physical cells in React. When food nodes were created, virtual chemical markers diffuse through the space. The agents deposit chemical pathways based on food density and tube thickness.
          </p>,
          <p key="p4" className="mt-4">
            This biological behavior maps perfectly to peer-to-peer (P2P) distributed network architectures. By letting localized database nodes dynamically route synchronization requests based on simulated biological markers, we can create self-healing databases that adapt to high traffic spikes without needing centralized load balancers.
          </p>
        ]
      }
    },
    {
      id: 4,
      title: "The surprisingly deep statistics inside CRISPR research",
      readTime: "6 min read",
      date: "May 2026",
      icon: (
        <svg className="w-6 h-6 stroke-[#4E85BF] stroke-[1.5]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Bell curve distribution chart */}
          <path d="M3 20h18" strokeLinecap="round" />
          <path d="M5 20c3 0 4-12 7-12s4 12 7 12" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="12" y1="8" x2="12" y2="20" strokeDasharray="2 2" />
        </svg>
      ),
      summary: "Analyzing CRISPR gene-editing false positives and off-target cuts using Bayesian probability ratios modeled in JavaScript.",
      essay: {
        subtitle: "Bayesian Logic at the Precision Cutting Edge of Biology",
        paragraphs: [
          <p key="p1">
            CRISPR-Cas9 is celebrated as a molecular scalpel that can edit specific sequences of DNA. However, the guide RNA (gRNA) targeting a 20-base pair sequence can sometimes bind to a similar but non-target sequence on our genome, causing unintended cuts—known as <em>off-target edits</em>. 
          </p>,
          <p key="p2">
            In high-throughput genetic screens, identifying these off-target events from noise requires deep statistics. If you sequence edited cells, you will find base mutations. But how do you prove theCas9 cut them rather than natural cellular mutations?
          </p>,
          <p key="p3" className="my-4 pl-4 border-l-2 border-[#4E85BF] italic text-text-primary/80">
            &ldquo;CRISPR research is, fundamentally, a signal-detection problem. Cas9 activity is a statistical probability curve, not a binary switch.&rdquo;
          </p>,
          <p key="p4">
            By building Bayesian likelihood models in JavaScript, I mapped Cas9 cutting ratios based on matching mismatches. Using these probability metrics, genomics researchers can optimize gRNA selections to minimize off-target cuts before executing costly wet lab sequences.
          </p>
        ]
      }
    },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.25, 0.1, 0.25, 1] as any,
      },
    },
  };

  return (
    <section id="journal" className="bg-bg py-20 md:py-28 overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header section with Framer Motion scroll hook */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="flex justify-between items-end mb-12 md:mb-16"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-body">Journal</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-text-primary mb-4 font-body">
              Recent <span className="font-display italic text-text-primary/95">thoughts</span>
            </h2>
            <p className="text-sm md:text-base text-muted font-light leading-relaxed">
              Notes on biology, code, and the strange overlap between them.
            </p>
          </div>

          {/* View All button (visible on md+) */}
          <div className="hidden md:inline-flex">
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
                View all thoughts <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 font-sans">→</span>
              </span>
            </a>
          </div>
        </motion.div>

        {/* Entries Layout (Horizontal Pills) */}
        <div className="flex flex-col gap-4">
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              onClick={() => setSelectedEntry(entry)}
              data-cursor-text="READ"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: entry.id * 0.1, ease: "easeOut" }}
              className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 md:p-5 rounded-[24px] sm:rounded-full bg-surface/30 hover:bg-surface border border-stroke transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                {/* SVG Icon Container */}
                <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-bg border border-stroke relative shrink-0 transition-transform duration-500 group-hover:rotate-6">
                  {/* Subtle hover accent backplate */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 accent-gradient transition-opacity duration-350" />
                  <div className="relative z-10">{entry.icon}</div>
                </div>

                {/* Entry Title */}
                <div>
                  <h3 className="text-sm sm:text-base md:text-lg font-medium text-text-primary/90 group-hover:text-text-primary transition-colors duration-300 font-body leading-tight">
                    {entry.title}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-muted font-light leading-relaxed truncate max-w-sm sm:max-w-md md:max-w-lg mt-0.5 hidden sm:block">
                    {entry.summary}
                  </p>
                </div>
              </div>

              {/* Metadata & Actions */}
              <div className="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-6 pl-16 sm:pl-0">
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[11px] font-semibold font-body text-muted uppercase tracking-wider bg-stroke/40 px-2.5 py-1 rounded-full">
                    {entry.readTime}
                  </span>
                  <span className="text-xs text-muted font-light font-body">{entry.date}</span>
                </div>

                {/* Arrow Icon */}
                <div className="w-8 h-8 rounded-full border border-stroke flex items-center justify-center text-muted group-hover:text-text-primary group-hover:border-text-primary group-hover:bg-bg/50 transition-all duration-300 scale-90 group-hover:scale-100 shrink-0">
                  <span className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 font-sans">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Majestic Thoughts Essay Reader Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEntry(null)}
              className="absolute inset-0 bg-bg/95 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.93, opacity: 0, y: 30 }}
              transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
              className="relative w-full max-w-3xl bg-surface/90 border border-stroke rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col h-[80vh] md:h-auto max-h-[85vh]"
            >
              {/* Header Action Row */}
              <div className="flex justify-between items-center px-6 md:px-8 py-5 border-b border-stroke/40">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-semibold font-body text-[#89AACC] uppercase tracking-wider bg-stroke/60 px-2.5 py-0.5 rounded">
                    {selectedEntry.readTime}
                  </span>
                  <span className="text-xs text-muted font-body font-light">{selectedEntry.date}</span>
                </div>
                {/* Close Button */}
                <button
                  onClick={() => setSelectedEntry(null)}
                  className="w-8 h-8 rounded-full border border-stroke text-muted hover:text-text-primary hover:border-text-primary flex items-center justify-center transition-colors duration-300 font-sans cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>

              {/* Essay Body Reader Container */}
              <div className="flex-1 p-6 md:p-10 overflow-y-auto text-left">
                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-text-primary font-body mb-2 leading-tight">
                  {selectedEntry.title}
                </h2>
                
                {/* Subtitle */}
                <h3 className="text-sm md:text-base text-[#89AACC] font-display italic font-light tracking-wide mb-8">
                  {selectedEntry.essay.subtitle}
                </h3>

                {/* Paragraph Content */}
                <div className="text-sm md:text-base text-muted font-light leading-relaxed flex flex-col gap-5 border-t border-stroke/30 pt-6">
                  {selectedEntry.essay.paragraphs}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 md:px-8 py-5 border-t border-stroke/40 bg-surface/30 flex justify-between items-center text-[10px] text-muted/50 font-mono">
                <div>WRITTEN BY JEET YADAV</div>
                <div>🧬 BIOLOGY // SYSTEMS // CODE</div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
