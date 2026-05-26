import React from "react";
import { motion } from "framer-motion";

interface StatItem {
  value: string;
  label: string;
  highlight?: boolean;
}

export const Stats: React.FC = () => {
  const stats: StatItem[] = [
    { value: "3+", label: "Years of Research Experience" },
    { value: "20+", label: "Projects Built" },
    { value: "100%", label: "Curiosity Remaining", highlight: true },
  ];

  return (
    <section id="stats" className="bg-bg py-20 md:py-28 border-t border-b border-stroke/60 select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
              className="flex flex-col items-center md:items-start text-center md:text-left group"
            >
              {/* Stat Value */}
              <h3
                className={`text-6xl md:text-7xl lg:text-8xl font-display font-medium tracking-tighter leading-none mb-4 ${
                  stat.highlight
                    ? "accent-gradient-text"
                    : "text-text-primary group-hover:text-text-primary/90 transition-colors duration-300"
                }`}
              >
                {stat.value}
              </h3>

              {/* Stats Line Label */}
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full accent-gradient" />
                <p className="text-xs md:text-sm text-muted uppercase tracking-[0.15em] font-body font-light">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
