import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const textEl = textRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let isHovering = false;
    let isClicked = false;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseDown = () => {
      isClicked = true;
    };

    const handleMouseUp = () => {
      isClicked = false;
    };

    const animate = () => {
      // Elastic lag factor for the outer follow ring
      const speed = 0.15;
      ringX += (mouseX - ringX) * speed;
      ringY += (mouseY - ringY) * speed;

      // Translate the central dot immediately
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      // Apply coordinates translation
      if (!isHovering) {
        let scale = 1;
        if (isClicked) {
          scale = 0.65;
          ring.style.backgroundColor = "rgba(137, 170, 204, 0.2)";
        } else {
          ring.style.backgroundColor = "transparent";
        }
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${scale})`;
      } else {
        // Translation during hovering
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(1)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Periodical scanner to bind listeners to new dynamic buttons/cards
    const scanHoverables = () => {
      const hoverables = document.querySelectorAll(
        "a, button, [role='button'], .cursor-pointer, input, textarea, [data-cursor-text]"
      );
      
      hoverables.forEach((el) => {
        // Prevent duplicate attachments
        if (el.getAttribute("data-cursor-bound")) return;
        el.setAttribute("data-cursor-bound", "true");

        const cursorText = el.getAttribute("data-cursor-text") || "";

        el.addEventListener("mouseenter", () => {
          isHovering = true;
          if (cursorText && textEl) {
            textEl.innerText = cursorText;
            textEl.style.opacity = "1";
            // Expand follower ring to a glowing glass capsule
            ring.style.width = "72px";
            ring.style.height = "72px";
            ring.style.borderColor = "#89AACC";
            ring.style.backgroundColor = "rgba(137, 170, 204, 0.12)";
            ring.style.boxShadow = "0 0 16px rgba(137, 170, 204, 0.4)";
          } else {
            // Standard action scale
            ring.style.width = "48px";
            ring.style.height = "48px";
            ring.style.borderColor = "#89AACC";
            ring.style.boxShadow = "0 0 12px rgba(137, 170, 204, 0.25)";
          }
          dot.style.opacity = "0"; // Hide center dot for clean visualization
        });

        el.addEventListener("mouseleave", () => {
          isHovering = false;
          if (textEl) {
            textEl.style.opacity = "0";
          }
          // Restore standard follow circle
          ring.style.width = "32px";
          ring.style.height = "32px";
          ring.style.borderColor = "rgba(245, 245, 245, 0.4)";
          ring.style.backgroundColor = "transparent";
          ring.style.boxShadow = "none";
          dot.style.opacity = "1";
          dot.style.backgroundColor = "hsl(var(--text))";
        });
      });

      // Scan and bind magnetic attraction effects
      const magnetics = document.querySelectorAll("[data-magnetic]");
      magnetics.forEach((el) => {
        if (el.getAttribute("data-magnetic-bound")) return;
        el.setAttribute("data-magnetic-bound", "true");

        el.addEventListener("mousemove", (e: any) => {
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;

          gsap.to(el, {
            x: x * 0.32,
            y: y * 0.32,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        el.addEventListener("mouseleave", () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.3)",
          });
        });
      });
    };

    const frameId = requestAnimationFrame(animate);
    scanHoverables();
    const scanInterval = setInterval(scanHoverables, 1000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(frameId);
      clearInterval(scanInterval);
    };
  }, []);

  return (
    <>
      {/* Central exact point dot */}
      <div
        ref={dotRef}
        className="hidden md:block fixed top-0 left-0 w-1.5 h-1.5 bg-text-primary rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 transition-[opacity,background-color] duration-300"
      />
      {/* Lagged glowing follow ring */}
      <div
        ref={ringRef}
        className="hidden md:block fixed top-0 left-0 w-8 h-8 rounded-full border border-text-primary/40 pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 transition-[border-color,box-shadow,background-color,width,height] duration-300 ease-out flex items-center justify-center"
      >
        <span
          ref={textRef}
          className="absolute text-[8px] font-semibold tracking-[0.2em] font-body text-text-primary uppercase opacity-0 transition-opacity duration-200 select-none pointer-events-none text-center"
        />
      </div>
    </>
  );
};
