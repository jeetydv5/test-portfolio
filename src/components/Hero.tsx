import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import gsap from "gsap";
import heroBgImg from "../assets/hero_bg.png";

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Researcher", "Builder", "Bio-Coder", "Explorer"];

  // Cycle role titles every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  // Configure interactive HTML5 Canvas with dual Bio-Synapse Net & mouse Trail sparks
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const trailParticles: TrailParticle[] = [];
    const particleCount = Math.min(Math.floor((width * height) / 12000), 110);

    let mouseX = -1000;
    let mouseY = -1000;
    let lastMouseX = -1000;
    let lastMouseY = -1000;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Slower velocities representing micro-organic fluids
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Synaptic attraction logic
        if (mouseX > -500) {
          const dx = mouseX - this.x;
          const dy = mouseY - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 180) {
            const force = (180 - dist) / 1800;
            this.x += (dx / dist) * force * 10;
            this.y += (dy / dist) * force * 10;
          }
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(137, 170, 204, 0.35)";
        ctx.fill();
      }
    }

    class TrailParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      maxLife: number;
      life: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.6 + 0.4;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.size = Math.random() * 3.5 + 1.5;
        this.maxLife = Math.random() * 30 + 25;
        this.life = this.maxLife;

        // Biological bioluminescence palettes
        const colors = [
          "rgba(137, 170, 204, ", // Soft cyan
          "rgba(78, 133, 191, ",  // Premium HSL accent
          "rgba(122, 237, 189, ", // Biological Seafoam Green
          "rgba(240, 246, 252, "  // White bioluminescent core
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.size *= 0.96;
        this.life--;
      }

      draw() {
        if (!ctx) return;
        const alpha = this.life / this.maxLife;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `${this.color}${alpha * 0.7})`;
        ctx.fill();
      }
    }

    // Initialize background nodes
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      // Spawn trail particles when cursor is moving
      if (lastMouseX !== -1000) {
        const dx = mouseX - lastMouseX;
        const dy = mouseY - lastMouseY;
        const speed = Math.sqrt(dx * dx + dy * dy);
        
        // Spawn intensity based on velocity
        const count = Math.min(Math.floor(speed / 3) + 1, 4);
        for (let i = 0; i < count; i++) {
          // Add slight jitter along path for continuity
          const jitterX = mouseX - dx * (i / count);
          const jitterY = mouseY - dy * (i / count);
          trailParticles.push(new TrailParticle(jitterX, jitterY));
        }
      }

      lastMouseX = mouseX;
      lastMouseY = mouseY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
      lastMouseX = -1000;
      lastMouseY = -1000;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw synapse mesh network
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 85) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const alpha = ((85 - dist) / 85) * 0.16;
            ctx.strokeStyle = `rgba(137, 170, 204, ${alpha})`;
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }
      }

      // Draw & Update primary synapse nodes
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Draw & Update organic liquid trails
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const tp = trailParticles[i];
        tp.update();
        tp.draw();
        if (tp.life <= 0) {
          trailParticles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Configure HLS streaming for background video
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
        video.play().catch((e) => console.log("Auto-play blocked initially:", e));
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native Safari/iOS fallback
      video.src = streamUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((e) => console.log("Native auto-play blocked:", e));
      });
    }
  }, []);

  // GSAP Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Name Reveal
      tl.to(".name-reveal", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.1,
      });

      // Blur in eyebrow, HUD console, description, and CTAs
      tl.to(
        ".blur-in",
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 1,
          stagger: 0.1,
        },
        "-=0.95"
      );
    });

    return () => ctx.revert();
  }, []);

  const handleScrollToWork = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center items-center px-4 py-20 md:py-24 select-none bg-bg"
    >
      {/* Background Media & Underlays */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-bg pointer-events-none">
        {/* Flipped/layered bio-tech image underlay */}
        <img
          src={heroBgImg}
          alt="Bioluminescent computational biology background"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-screen scale-105 animate-pulse [animation-duration:10s] z-0"
        />

        {/* HLS Video Stream Overlay */}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover opacity-25 mix-blend-lighten z-10"
        />

        {/* Dark mask overlay */}
        <div className="absolute inset-0 bg-black/50 z-20" />
        
        {/* Bottom fade gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent z-30" />
      </div>

      {/* Interactive HTML5 Bio-Synapse & Trail Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-15 pointer-events-auto opacity-75"
      />

      {/* Floating Ambient Bio-particles */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[12%] w-36 h-36 rounded-full bg-[#89AACC]/5 blur-3xl animate-pulse [animation-duration:7s]" />
        <div className="absolute bottom-[28%] right-[10%] w-48 h-48 rounded-full bg-[#4E85BF]/5 blur-3xl animate-pulse [animation-duration:9s] [animation-delay:2s]" />

        {/* Bioluminescent Micro-nodes */}
        <div className="absolute top-[38%] right-[22%] w-1.5 h-1.5 rounded-full bg-[#89AACC]/40 animate-ping [animation-duration:3s]" />
        <div className="absolute bottom-[42%] left-[18%] w-1 h-1 rounded-full bg-[#4E85BF]/60 animate-ping [animation-duration:4s] [animation-delay:1.2s]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-45 flex flex-col items-center text-center max-w-4xl px-4 mt-8 md:mt-12 pointer-events-none">
        {/* Eyebrow */}
        <p className="text-[10px] md:text-xs text-muted uppercase tracking-[0.35em] mb-4 md:mb-6 blur-in">
          PORTFOLIO &apos;26
        </p>

        {/* Name with custom backlight glow */}
        <h1 className="text-6xl md:text-8xl lg:text-[8.5rem] font-display italic leading-[0.8] tracking-tight mb-6 name-reveal relative">
          <span className="relative z-10 bg-gradient-to-r from-[#89AACC] via-[#E2EAF4] to-[#4E85BF] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(137,170,204,0.35)] select-text">
            jeet yadav
          </span>
          <span className="absolute -inset-x-12 top-1/2 -translate-y-1/2 h-20 bg-gradient-to-r from-[#89AACC]/15 to-[#4E85BF]/15 blur-[85px] rounded-full z-0 pointer-events-none" />
        </h1>

        {/* Role line with spacing fixes */}
        <div className="text-sm md:text-lg font-body text-muted mb-5 blur-in flex items-center justify-center gap-1.5 h-8">
          <span>A </span>
          <span className="relative w-[100px] md:w-[130px] text-center inline-block h-full mx-1">
            <span
              key={roleIndex}
              className="font-display italic text-text-primary animate-role-fade-in inline-block absolute left-0 right-0"
            >
              {roles[roleIndex]}
            </span>
          </span>
          <span> based in Noida.</span>
        </div>

        {/* Description */}
        <p className="text-xs md:text-sm text-muted/80 max-w-md mb-8 blur-in leading-relaxed font-light font-body">
          Biology student &amp; tech enthusiast. I research living systems and build digital ones — looking for patterns at the intersection of carbon and silicon.
        </p>

        {/* Floating Bio-Digital Interface Console HUD */}
        <div className="w-full max-w-2xl bg-surface/40 border border-stroke/45 backdrop-blur-md rounded-2xl p-5 mb-8 text-left blur-in relative overflow-hidden group/console">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />
          
          {/* Decorative glowing bio-pulse corner */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#89AACC]/10 to-transparent blur-xl pointer-events-none animate-pulse [animation-duration:4s]" />

          {/* Grid Layout inside console */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:divide-x md:divide-stroke/40">
            {/* Column 1: Node Coordinates */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-[9px] text-muted tracking-[0.25em] uppercase font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC] animate-pulse" />
                Terminal Node
              </div>
              <p className="text-xs text-text-primary font-mono font-semibold tracking-wide mt-1">
                DELHI, IN <span className="text-muted/60 text-[10px]">[28.6139° N, 77.2090° E]</span>
              </p>
              <p className="text-[10px] text-muted leading-tight font-light font-body mt-0.5">
                Research base for computational biochemistry and DNA analysis.
              </p>
            </div>

            {/* Column 2: Tech-Bio Interface Status */}
            <div className="flex flex-col gap-1 md:pl-4">
              <div className="flex items-center gap-1.5 text-[9px] text-muted tracking-[0.25em] uppercase font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4E85BF] animate-ping" />
                Network Identity
              </div>
              <a
                href="https://github.com/jeetydv5"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="GITHUB"
                className="text-xs text-text-primary font-mono font-semibold tracking-wide hover:text-[#89AACC] transition-colors duration-300 w-fit pointer-events-auto flex items-center gap-1 mt-1"
              >
                github.com/jeetydv5
                <span className="text-[9px] text-muted/80">↗</span>
              </a>
              <p className="text-[10px] text-muted leading-tight font-light font-body mt-0.5">
                Primary repositories for genetic solvers and cellular simulation pipelines.
              </p>
            </div>

            {/* Column 3: Diagnostic Core */}
            <div className="flex flex-col gap-1 md:pl-4">
              <div className="flex items-center gap-1.5 text-[9px] text-muted tracking-[0.25em] uppercase font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Synaptic Kernel
              </div>
              <p className="text-xs text-text-primary font-mono font-semibold tracking-wide mt-1">
                SYS_STATUS: <span className="text-green-400 font-bold">ACTIVE</span>
              </p>
              {/* Micro-spark dynamic bar */}
              <div className="w-full bg-stroke h-1 rounded-full overflow-hidden mt-2.5 relative">
                <div className="absolute top-0 left-0 h-full w-[85%] bg-gradient-to-r from-[#89AACC] to-[#4E85BF] rounded-full animate-[pulse_2s_infinite]" />
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="inline-flex flex-row gap-4 blur-in pointer-events-auto">
          {/* See Works */}
          <button
            onClick={handleScrollToWork}
            data-magnetic
            data-cursor-text="EXPLORE"
            className="group relative rounded-full text-xs md:text-sm font-semibold px-6 md:px-8 py-3.5 bg-text-primary text-bg transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden hover:text-text-primary cursor-pointer"
          >
            {/* Accent gradient border on hover */}
            <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient p-[1px] transition-opacity duration-300">
              <span className="block w-full h-full bg-bg rounded-full" />
            </span>
            <span className="relative z-10">See Works</span>
          </button>

          {/* Reach out */}
          <a
            href="mailto:hello@jeetyadav.com"
            data-magnetic
            data-cursor-text="HELLO"
            className="group relative rounded-full text-xs md:text-sm font-semibold px-6 md:px-8 py-3.5 bg-bg text-text-primary border border-stroke transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center hover:border-transparent cursor-pointer"
          >
            {/* Accent gradient border on hover */}
            <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient p-[1px] transition-opacity duration-300">
              <span className="block w-full h-full bg-bg rounded-full" />
            </span>
            <span className="relative z-10">Reach out...</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-35 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-[9px] text-muted uppercase tracking-[0.25em]">SCROLL</span>
        <div className="w-[1px] h-10 bg-stroke/60 relative overflow-hidden rounded-full">
          <div className="absolute top-0 left-0 w-full h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
