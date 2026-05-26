import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import cellSimulationImg from "../assets/cell_simulation.png";
import biodataDashboardImg from "../assets/biodata_dashboard.png";
import genomicsExplorerImg from "../assets/genomics_explorer.png";
import labAutomationImg from "../assets/lab_automation.png";

interface Project {
  id: number;
  title: string;
  tagline: string;
  description: string;
  span: string;
  aspect: string;
  image: string;
  technologies: string[];
  github: string;
  details: {
    overview: string;
    architecture: string;
    biodynamics: string;
  };
}

export const SelectedWorks: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "biodynamics">("overview");

  const projects: Project[] = [
    {
      id: 1,
      title: "Cell Simulation Engine",
      tagline: "Agent-Based Automata Model",
      description: "An agent-based simulation of cellular automata, built in Python and visualized in the browser.",
      span: "md:col-span-7",
      aspect: "aspect-[16/10] md:aspect-[16/11]",
      image: cellSimulationImg,
      technologies: ["React", "HTML5 Canvas", "Web Workers", "WebSockets", "Python", "NumPy"],
      github: "https://github.com/jeetydv5/cell-simulation",
      details: {
        overview: "The Cell Simulation Engine is an interactive bio-mimetic tool designed to model and visualize agent-based cellular automata in real time. It allows researchers to study complex self-organizing structures and emergency cell behaviors through simple, local interaction rules directly in the browser.",
        architecture: "Built with a modular high-performance architecture. The biological grid updates are calculated in a parallelized multi-threaded background Web Worker loop to prevent main thread blocking, achieving a rock-solid 60 FPS on infinite 2D maps. The React front-end renders these grids dynamically on an optimized double-buffered HTML5 Canvas element.",
        biodynamics: "Translates organic processes like cellular respiration, division (mitosis), metabolic energy costs, and food-source foraging rules into programmatic parameters. By adjusting diffusion rates and nutrient values, users can observe the evolution of complex structures resembling slime mold pathfinding or bacterial colony growths."
      }
    },
    {
      id: 2,
      title: "BioData Dashboard",
      tagline: "Interactive Diagnostics & Viz",
      description: "Interactive data visualization tool for processing and exploring large biological datasets.",
      span: "md:col-span-5",
      aspect: "aspect-[16/10] md:aspect-[16/11]",
      image: biodataDashboardImg,
      technologies: ["React", "D3.js", "WebAssembly", "TypeScript", "Tailwind CSS"],
      github: "https://github.com/jeetydv5/biodata-dashboard",
      details: {
        overview: "BioData Dashboard is a state-of-the-art computational biology dashboard that parses, maps, and visualizes complex multidimensional multi-omics files (proteomics, transcriptomics) directly in the client browser with zero server latency.",
        architecture: "Uses Rust-compiled WebAssembly modules to handle heavy parsing tasks like sequencing datasets and raw MS/MS spectrometry data frames. The interactive, responsive charts are designed using D3.js linked into React hooks, showing over 100,000 active gene/protein interaction nodes with smooth force-directed physics.",
        biodynamics: "Maps genetic regulatory circuits and protein-protein interaction networks (PPI) as organic node-link networks. Interactive metrics automatically calculate binding affinity constants (Kd), transcript depletion indices, and cellular pathway expressions on-the-fly based on public datasets."
      }
    },
    {
      id: 3,
      title: "Genomics Explorer",
      tagline: "Sequence Pattern Alignment",
      description: "A lightweight bioinformatics tool for exploring gene expression patterns from public datasets.",
      span: "md:col-span-5",
      aspect: "aspect-[16/10] md:aspect-[16/11]",
      image: genomicsExplorerImg,
      technologies: ["TypeScript", "Chart.js", "NCBI Entrez API", "Web Workers"],
      github: "https://github.com/jeetydv5/genomics-explorer",
      details: {
        overview: "Genomics Explorer is a lightweight, responsive bioinformatics utility that interfaces directly with the NCBI Entrez API, enabling students and biologists to query, search, and visualize genetic expression patterns and base alignments.",
        architecture: "Utilizes a custom API caching layer inside a client-side Service Worker to store gene profiles, reducing NCBI throttling. Chart.js is integrated to render high-contrast gene expression profiles across different organ tissues and mutation states, and alignment grids are computed in real time.",
        biodynamics: "Implements the Needleman-Wunsch global sequence alignment and Smith-Waterman local alignment algorithms in pure TypeScript. It visually reveals nucleotide base matches [A, T, C, G], gap penalties, and evolutionary conservation indexes to discover gene mutations."
      }
    },
    {
      id: 4,
      title: "Lab Automation Tool",
      tagline: "IoT Sensor Logging & Scripting",
      description: "Raspberry Pi–based system that automates repetitive lab measurements and logs data in real time.",
      span: "md:col-span-7",
      aspect: "aspect-[16/10] md:aspect-[16/11]",
      image: labAutomationImg,
      technologies: ["React", "FastAPI", "Python", "Raspberry Pi", "I2C Sensor Hub", "SSE"],
      github: "https://github.com/jeetydv5/lab-automation",
      details: {
        overview: "The Lab Automation Tool is a physical IoT integration project that links laboratory sensor hardware directly into a clean, modern web interface. It automates repetitive measuring processes like liquid optical density scanning and pH levels.",
        architecture: "A Raspberry Pi 4 runs a Python-based FastAPI webserver connected to optical density sensors and multi-channel hardware boards via the I2C protocol. Real-time data streams are sent to our React frontend via Server-Sent Events (SSE) for sub-second, lag-free hardware graphing and logging.",
        biodynamics: "Specifically built to capture microbial growth saturation curves (OD600) and log enzyme kinetic reactions. The system automatically plots growth phases (lag phase, log phase, stationary phase) and fires digital hooks when target growth values are reached."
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
    <section id="work" className="bg-bg py-20 md:py-28 overflow-hidden select-none">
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
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-body">Selected Work</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-text-primary mb-4 font-body">
              Featured <span className="font-display italic text-text-primary/95">projects</span>
            </h2>
            <p className="text-sm md:text-base text-muted font-light leading-relaxed">
              A selection of projects spanning computational biology, data tools, and experimental interfaces.
            </p>
          </div>

          {/* View All Works button (visible on md+) */}
          <div className="hidden md:inline-flex">
            <a
              href="https://github.com/jeetydv5"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              data-cursor-text="VIEW"
              className="group relative rounded-full text-xs font-semibold px-6 py-3 bg-surface border border-stroke transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 hover:border-transparent text-text-primary cursor-pointer"
            >
              {/* Accent gradient border on hover */}
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient p-[1px] transition-opacity duration-300">
                <span className="block w-full h-full bg-surface rounded-full" />
              </span>
              <span className="relative z-10 flex items-center gap-1.5">
                View all work <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 font-sans">→</span>
              </span>
            </a>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              onClick={() => {
                setSelectedProject(project);
                setActiveTab("overview");
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: project.id * 0.1, ease: [0.25, 0.1, 0.25, 1] as any }}
              data-cursor-text="INSPECT"
              className={`group relative bg-surface border border-stroke rounded-3xl overflow-hidden ${project.span} ${project.aspect} cursor-pointer flex flex-col justify-between`}
            >
              {/* Halftone Dot Overlay */}
              <div className="absolute inset-0 halftone-overlay opacity-15 pointer-events-none mix-blend-multiply z-20" />

              {/* Graphic background */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-45 z-10"
              />

              {/* Title & Tagline initially showing */}
              <div className="relative z-20 p-6 md:p-8 w-full flex justify-between items-start pointer-events-none select-none">
                <div>
                  <span className="text-[10px] text-muted font-body uppercase tracking-[0.25em] bg-bg/60 px-2 py-0.5 rounded backdrop-blur-[2px]">
                    {project.tagline}
                  </span>
                  <h3 className="text-xl md:text-2xl font-medium tracking-tight text-text-primary mt-2 font-body">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Glassmorphic Hover Overlay */}
              <div className="absolute inset-0 bg-bg/85 backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6 md:p-8 z-30">
                <div className="max-w-sm mb-4">
                  <span className="text-[10px] text-muted font-body uppercase tracking-[0.25em]">
                    {project.tagline}
                  </span>
                  <h3 className="text-xl md:text-2xl font-medium tracking-tight text-text-primary mt-1 mb-2 font-body">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-muted font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Micro-Interaction Button */}
                <div className="w-fit">
                  <span className="relative inline-flex items-center justify-center p-[1px] rounded-full overflow-hidden accent-gradient">
                    <span className="block bg-text-primary text-bg font-semibold rounded-full text-[11px] uppercase tracking-wider px-5 py-2">
                      Inspect Project
                    </span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Advanced Project Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-bg/95 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.93, opacity: 0, y: 30 }}
              transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
              className="relative w-full max-w-4xl bg-surface/90 border border-stroke rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col md:flex-row h-[85vh] md:h-auto max-h-[90vh]"
            >
              {/* Left Column (High-res Graphic Panel) */}
              <div className="w-full md:w-5/12 relative bg-bg flex items-center justify-center border-b md:border-b-0 md:border-r border-stroke overflow-hidden h-48 md:h-auto min-h-[200px]">
                <div className="absolute inset-0 halftone-overlay opacity-15 z-10" />
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/90 to-transparent z-10 block md:hidden" />
              </div>

              {/* Right Column (Detailed Tabbed Descriptions) */}
              <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between overflow-y-auto h-full">
                <div>
                  {/* Top Row Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#89AACC] font-semibold bg-stroke/30 px-2 py-0.5 rounded">
                        {selectedProject.tagline}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-text-primary font-body mt-2 leading-none">
                        {selectedProject.title}
                      </h3>
                    </div>
                    {/* Close button */}
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="w-8 h-8 rounded-full border border-stroke text-muted hover:text-text-primary hover:border-text-primary flex items-center justify-center transition-colors duration-300 font-sans cursor-pointer shrink-0"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Tabs Nav Header */}
                  <div className="flex border-b border-stroke/40 mb-6 gap-6 text-xs font-medium text-muted">
                    <button
                      onClick={() => setActiveTab("overview")}
                      className={`pb-3 relative transition-colors duration-300 cursor-pointer ${
                        activeTab === "overview" ? "text-text-primary font-semibold" : "hover:text-text-primary"
                      }`}
                    >
                      Overview
                      {activeTab === "overview" && (
                        <motion.span layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#89AACC]" />
                      )}
                    </button>
                    <button
                      onClick={() => setActiveTab("architecture")}
                      className={`pb-3 relative transition-colors duration-300 cursor-pointer ${
                        activeTab === "architecture" ? "text-text-primary font-semibold" : "hover:text-text-primary"
                      }`}
                    >
                      System Architecture
                      {activeTab === "architecture" && (
                        <motion.span layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#89AACC]" />
                      )}
                    </button>
                    <button
                      onClick={() => setActiveTab("biodynamics")}
                      className={`pb-3 relative transition-colors duration-300 cursor-pointer ${
                        activeTab === "biodynamics" ? "text-text-primary font-semibold" : "hover:text-text-primary"
                      }`}
                    >
                      Bio-Dynamics
                      {activeTab === "biodynamics" && (
                        <motion.span layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#89AACC]" />
                      )}
                    </button>
                  </div>

                  {/* Tab Contents Panel */}
                  <div className="min-h-[160px] text-sm text-muted font-light leading-relaxed">
                    {activeTab === "overview" && (
                      <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                        <p className="mb-6">{selectedProject.details.overview}</p>
                        <h4 className="text-xs uppercase tracking-wider text-text-primary font-semibold mb-3">Technologies Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.technologies.map((tech) => (
                            <span key={tech} className="text-[10px] font-mono bg-stroke/60 text-[#89AACC] px-2.5 py-1 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "architecture" && (
                      <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                        <p>{selectedProject.details.architecture}</p>
                      </motion.div>
                    )}

                    {activeTab === "biodynamics" && (
                      <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                        <p>{selectedProject.details.biodynamics}</p>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="mt-8 border-t border-stroke/40 pt-6 flex justify-between items-center gap-4">
                  <div className="text-[11px] text-muted/60 font-mono">
                    TARGET // RESEARCH_V26
                  </div>
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    data-cursor-text="GITHUB"
                    className="group relative rounded-full text-xs font-semibold px-6 py-2.5 bg-text-primary text-bg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-1.5 hover:bg-bg hover:text-text-primary cursor-pointer"
                  >
                    {/* Accent gradient border on hover */}
                    <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient p-[1px] transition-opacity duration-300">
                      <span className="block w-full h-full bg-bg rounded-full" />
                    </span>
                    <span className="relative z-10">Inspect Repository ↗</span>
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
