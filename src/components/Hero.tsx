"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/contexts/AppContext";

export default function Hero() {
  const { lang } = useApp();
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
        pin: true,
        pinSpacing: false,
      },
    });

    // 1. Zoom Out camera effect: Starts extremely close (scale: 2.5), zooms out to reveal context (scale: 1)
    tl.fromTo(
      bgRef.current,
      { scale: 2.2, filter: "brightness(0.5) blur(4px)" },
      { scale: 1.0, filter: "brightness(0.35) blur(0px)", ease: "power1.inOut" }
    );

    // 2. Discover typography: "جدد روحك" slowly fades in and slides up, feeling part of the architecture
    tl.fromTo(
      titleRef.current,
      { y: 60, opacity: 0, letterSpacing: "0.2em" },
      { y: 0, opacity: 1, letterSpacing: lang === "ar" ? "0em" : "0.05em", duration: 0.8, ease: "power2.out" },
      "-=0.6"
    );

    // 3. Supporting text and CTAs fade in slowly after curiosity is established
    tl.fromTo(
      [subtitleRef.current, ctaRef.current],
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 0.6, ease: "power2.out" },
      "-=0.4"
    );

    // 4. Transform the breathing line from Preloader to a divider line
    tl.fromTo(
      lineRef.current,
      { strokeDasharray: "10 500", strokeDashoffset: 50 },
      { strokeDasharray: "500 500", strokeDashoffset: 0, duration: 1.0, ease: "power1.inOut" },
      "-=0.8"
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [lang]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-[#0F0D0B] flex flex-col justify-between"
    >
      {/* Abstract luxury texture background: starts super zoomed-in */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage: "url('/hero_stone_texture.png')",
        }}
      />

      {/* Gentle water reflection overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0D0B] via-transparent to-transparent opacity-80" />

      {/* Soft moving ambient light spot */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#D6B07A]/10 rounded-full blur-[140px] animate-pulse-slow" />

      {/* Spacer for header */}
      <div className="h-20" />

      {/* Cinematic Copy Composition */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-6 md:px-12">
        <h1
          ref={titleRef}
          className="text-5xl md:text-8xl font-extralight text-[#FAF7F2] select-none tracking-wide text-shadow-lg"
          style={{
            fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
            textShadow: "0px 4px 30px rgba(0,0,0,0.5)",
          }}
        >
          {lang === "ar" ? "جدد روحك" : "Reclaim Your Essence"}
        </h1>

        <p
          ref={subtitleRef}
          className="mt-6 text-base md:text-xl font-light text-[#E6DFD5]/80 max-w-xl mx-auto leading-relaxed"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar"
            ? "مساحة صُممت لتعيدك إلى توازنك."
            : "A sensory sanctuary designed to restore your equilibrium."}
        </p>

        {/* Cinematic CTAs - delayed and understated to trigger curiosity first */}
        <div
          ref={ctaRef}
          className="mt-10 flex flex-col sm:flex-row items-center gap-6 justify-center"
        >
          <a
            href="#state-explorer"
            className="group px-8 py-3 rounded-full border border-[#D6B07A]/40 text-[#D6B07A] text-sm tracking-widest uppercase hover:border-[#FAF7F2] hover:text-[#FAF7F2] transition-all duration-700 backdrop-blur-sm"
            style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
          >
            {lang === "ar" ? "ابدأ رحلتك" : "Begin Journey"}
          </a>
          <a
            href="#rituals"
            className="text-xs tracking-widest uppercase text-[#FAF7F2]/60 hover:text-[#D6B07A] transition-colors duration-500 py-2"
            style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
          >
            {lang === "ar" ? "احجز تجربتك" : "Book Ritual"}
          </a>
        </div>
      </div>

      {/* Decorative breathing transition line morphing into the next section */}
      <div className="relative z-10 w-full flex justify-center pb-12">
        <svg viewBox="0 0 400 20" className="w-64 h-6 text-[#D6B07A]/30">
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
