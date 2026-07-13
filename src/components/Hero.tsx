"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/contexts/AppContext";

export default function Hero() {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  // Spans for characters of "جدد روحك" (Arabic) and "RECLAIM" (English)
  const arChars = ["ج", "د", "د", " ", "ر", "و", "ح", "ك"];
  const enChars = ["R", "E", "C", "L", "A", "I", "M"];
  const chars = lang === "ar" ? arChars : enChars;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    // Select all child character spans
    const characterSpans = textContainerRef.current?.querySelectorAll(".char-fragment");
    if (!characterSpans) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=150%",
        scrub: 1.0,
        pin: true,
        pinSpacing: true,
      }
    });

    // 1. Initial scattered state to aligned assembled state
    // Characters start huge, rotated, and scattered outside the screen
    const scatterPositions = [
      { x: -300, y: -200, rotate: 45, scale: 5, opacity: 0 },
      { x: 200, y: -300, rotate: -60, scale: 4, opacity: 0 },
      { x: -150, y: 300, rotate: 30, scale: 5, opacity: 0 },
      { x: 300, y: 150, rotate: -20, scale: 6, opacity: 0 },
      { x: -250, y: -100, rotate: 75, scale: 4, opacity: 0 },
      { x: 100, y: 250, rotate: -45, scale: 5, opacity: 0 },
      { x: -80, y: -250, rotate: 15, scale: 4, opacity: 0 },
      { x: 250, y: -80, rotate: 90, scale: 6, opacity: 0 }
    ];

    // Set initial scatter positions
    characterSpans.forEach((span, idx) => {
      const pos = scatterPositions[idx % scatterPositions.length];
      gsap.set(span, {
        x: pos.x,
        y: pos.y,
        rotation: pos.rotate,
        scale: pos.scale,
        opacity: pos.opacity,
        transformOrigin: "center center"
      });
    });

    // Zoom out background image from extreme scale (3.0 -> 1.0)
    tl.fromTo(bgRef.current,
      { scale: 2.8, filter: "brightness(0.6) blur(6px)" },
      { scale: 1.0, filter: "brightness(0.3) blur(0px)", ease: "none", duration: 2.0 },
      0
    );

    // Assemble the character spans into the center (readability moment)
    tl.to(characterSpans, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      opacity: 1,
      stagger: 0.05,
      ease: "power2.inOut",
      duration: 1.8
    }, 0);

    // Reveal sub-copy and CTAs after letters align
    tl.fromTo(subRef.current,
      { opacity: 0, y: 30 },
      { opacity: 0.8, y: 0, ease: "power2.out", duration: 1.0 },
      "-=0.8"
    );

    // 2. Dissolve / Disperse scene into the next transition
    // Letters break apart again and baseline guides down
    tl.to(characterSpans, {
      y: 100,
      opacity: 0,
      scale: 0.8,
      stagger: 0.02,
      ease: "power2.in",
      duration: 1.0
    }, "+=0.3");

    tl.to(subRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.8
    }, "-=1.0");

    // Animate transition line
    tl.fromTo(lineRef.current,
      { strokeDasharray: "10 500", strokeDashoffset: 50 },
      { strokeDasharray: "500 500", strokeDashoffset: 0, duration: 1.5, ease: "power1.inOut" },
      0
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [lang]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-[#0F0D0B] flex flex-col justify-between"
    >
      {/* Ambiguous macro stone background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage: "url('/hero_stone_texture.png')",
        }}
      />

      {/* Luxury shadow gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0D0B] via-transparent to-transparent opacity-90" />
      <div className="absolute inset-0 bg-[#0F0D0B]/20" />

      {/* Motivated ambient light source */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#D6B07A]/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Spacer for header */}
      <div className="h-24" />

      {/* Assembled/Dispersed Spatial Typographic Composition */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-6">
        
        {/* Character Assembly Grid */}
        <div
          ref={textContainerRef}
          className="flex items-center justify-center gap-1.5 md:gap-3 flex-wrap select-none"
        >
          {chars.map((char, idx) => (
            <span
              key={idx}
              className="letter-fragment text-5xl md:text-9xl font-extralight text-[#FAF7F2] tracking-normal"
              style={{
                fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
                minWidth: char === " " ? "1.5rem" : "auto"
              }}
            >
              {char}
            </span>
          ))}
        </div>

        {/* Supporting Copy & Subdued Action */}
        <div ref={subRef} className="mt-8 opacity-0">
          <p
            className="text-sm md:text-lg font-light text-[#E6DFD5] max-w-md mx-auto leading-relaxed"
            style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
          >
            {lang === "ar"
              ? "مساحة صُممت لتعيدك إلى توازنك."
              : "A sanctuary crafted to align your equilibrium."}
          </p>
          <div className="mt-8 flex items-center justify-center gap-6">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#D6B07A] font-mono">
              {lang === "ar" ? "اسحب للبدء" : "scroll to begin"}
            </span>
          </div>
        </div>

      </div>

      {/* Handoff path drawing line to next scene */}
      <div className="relative z-10 w-full flex justify-center pb-12">
        <svg viewBox="0 0 400 20" className="w-64 h-6 text-[#D6B07A]/40">
          <path
            ref={lineRef}
            d="M 10 10 Q 200 10, 390 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
}
