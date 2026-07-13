"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/contexts/AppContext";

export default function NoiseToCalm() {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const stressWordRefs = useRef<HTMLSpanElement[]>([]);
  const calmTextRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const stressWords = {
    ar: ["ضوضاء", "وقت", "ضغط", "سرعة", "تشتت", "قلق"],
    en: ["noise", "time", "stress", "speed", "clutter", "anxiety"]
  };

  const currentWords = stressWords[lang] || stressWords.ar;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Initial positioning offsets for the stress words
    const offsets = [
      { x: "-25vw", y: "-20vh", scale: 1.8, delay: 0 },
      { x: "30vw", y: "-15vh", scale: 1.4, delay: 0.1 },
      { x: "-35vw", y: "15vh", scale: 1.5, delay: 0.2 },
      { x: "25vw", y: "20vh", scale: 1.7, delay: 0.05 },
      { x: "-10vw", y: "-35vh", scale: 1.3, delay: 0.15 },
      { x: "15vw", y: "-30vh", scale: 1.2, delay: 0.25 }
    ];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=150%",
        scrub: 1.0,
        pin: true,
        pinSpacing: true,
      }
    });

    // 1. Stress words drift away and dissolve
    stressWordRefs.current.forEach((word, idx) => {
      const offset = offsets[idx % offsets.length];
      tl.to(
        word,
        {
          x: `${parseFloat(offset.x) * 1.8}vw`,
          y: `${parseFloat(offset.y) * 1.8}vh`,
          opacity: 0,
          scale: 0.5,
          filter: "blur(8px)",
          ease: "power2.inOut"
        },
        0
      );
    });

    // 2. Dissolve background noise overlay and warm up the background color
    tl.to(
      bgRef.current,
      {
        backgroundColor: "#FAF7F2", // Clay-cream warm tone
        ease: "power1.inOut"
      },
      0
    );

    tl.to(
      overlayRef.current,
      {
        opacity: 0.02, // Lower the grain noise opacity
        ease: "power1.inOut"
      },
      0
    );

    // 3. Reveal the calm statement
    tl.fromTo(
      calmTextRef.current,
      { opacity: 0, scale: 0.85, filter: "blur(6px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", ease: "power2.out", duration: 0.8 },
      "-=0.4"
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [lang]);

  return (
    <section
      ref={containerRef}
      id="noise-to-calm"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Background layer transition */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-[#181512] transition-colors duration-1000 ease-in-out"
      />

      {/* Tension grain overlay (fades out as user scrolls) */}
      <div
        ref={overlayRef}
        className="absolute inset-0 w-full h-full bg-transparent noise-overlay opacity-30 mix-blend-overlay pointer-events-none"
      />

      {/* Floating Stress Words */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 select-none overflow-hidden">
        {currentWords.map((word, idx) => {
          const offsets = [
            { left: "20%", top: "25%" },
            { left: "70%", top: "30%" },
            { left: "15%", top: "65%" },
            { left: "75%", top: "70%" },
            { left: "45%", top: "15%" },
            { left: "55%", top: "80%" }
          ];
          const pos = offsets[idx % offsets.length];

          return (
            <span
              key={idx}
              ref={(el) => {
                if (el) stressWordRefs.current[idx] = el;
              }}
              className="absolute text-[#FAF7F2]/15 font-extralight tracking-widest text-3xl md:text-6xl transition-all"
              style={{
                left: pos.left,
                top: pos.top,
                fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
              }}
            >
              {word}
            </span>
          );
        })}
      </div>

      {/* Central Statement - The Calm Sanctuary */}
      <div
        ref={calmTextRef}
        className="relative z-20 text-center px-6 md:px-12 flex flex-col items-center justify-center"
      >
        <p
          className="text-4xl md:text-7xl font-extralight text-[#3E352B] tracking-wide"
          style={{
            fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
            lineHeight: 1.3
          }}
        >
          {lang === "ar" ? (
            <>
              هنا... <br />
              <span className="text-[#D6B07A] font-light">كل شيء يهدأ.</span>
            </>
          ) : (
            <>
              Here... <br />
              <span className="text-[#D6B07A] font-light">everything calms down.</span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
