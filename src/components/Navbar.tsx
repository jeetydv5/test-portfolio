import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple viewport detection for active sections
      const sections = ["home", "work", "journal", "explorations"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is within the top portion of viewport
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4"
    >
      <nav
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-1.5 md:py-2 transition-all duration-300 ${
          isScrolled ? "shadow-lg shadow-black/40 border-white/20 bg-surface/90" : ""
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => handleScrollTo("home")}
          data-magnetic
          data-cursor-text="JY"
          className="group relative flex items-center justify-center w-9 h-9 rounded-full overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {/* Accent gradient border container */}
          <span className="absolute inset-0 rounded-full accent-gradient group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
          {/* Inner ring */}
          <span className="absolute inset-[1.5px] bg-bg rounded-full flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary font-bold tracking-tighter">
              JY
            </span>
          </span>
        </button>

        {/* Divider */}
        <span className="hidden md:inline-block w-px h-5 bg-stroke mx-2" />

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleScrollTo("home")}
            data-cursor-text="HOME"
            className={`text-xs sm:text-sm font-medium font-body rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 cursor-pointer ${
              activeSection === "home"
                ? "text-text-primary bg-stroke/50"
                : "text-muted hover:text-text-primary hover:bg-stroke/30"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleScrollTo("work")}
            data-cursor-text="WORK"
            className={`text-xs sm:text-sm font-medium font-body rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 cursor-pointer ${
              activeSection === "work"
                ? "text-text-primary bg-stroke/50"
                : "text-muted hover:text-text-primary hover:bg-stroke/30"
            }`}
          >
            Work
          </button>
          <button
            onClick={() => handleScrollTo("journal")}
            data-cursor-text="JOURNAL"
            className={`text-xs sm:text-sm font-medium font-body rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 cursor-pointer ${
              activeSection === "journal"
                ? "text-text-primary bg-stroke/50"
                : "text-muted hover:text-text-primary hover:bg-stroke/30"
            }`}
          >
            Journal
          </button>
        </div>

        {/* Divider */}
        <span className="w-px h-5 bg-stroke mx-2" />

        {/* Say Hi Button */}
        <a
          href="mailto:hello@jeetyadav.com"
          data-magnetic
          data-cursor-text="SAY HI"
          className="group relative inline-flex items-center justify-center text-xs sm:text-sm font-medium font-body rounded-full px-3 sm:px-4 py-1.5 sm:py-2 overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-95 text-text-primary cursor-pointer"
        >
          {/* Accent gradient border on hover */}
          <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient p-[1.5px] transition-opacity duration-300">
            <span className="block w-full h-full bg-surface rounded-full" />
          </span>
          {/* Inner content */}
          <span className="relative z-10 flex items-center gap-1">
            Say hi <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </span>
        </a>
      </nav>
    </motion.header>
  );
};
