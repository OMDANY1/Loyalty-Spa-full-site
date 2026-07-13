"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/contexts/AppContext";

export default function SignatureRitualsHorizontal() {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Panel 1 refs
  const p1ImgRef = useRef<HTMLDivElement>(null);
  const p1TextRef = useRef<HTMLDivElement>(null);
  
  // Panel 2 refs
  const p2SlitRef = useRef<HTMLDivElement>(null);
  const p2TextRef = useRef<HTMLDivElement>(null);

  // Panel 3 refs
  const p3ContainerRef = useRef<HTMLDivElement>(null);
  const p3TextRef = useRef<HTMLDivElement>(null);

  // Mouse tracking state for Ritual 3 searchlight
  const [mousePos, setMousePos] = useState({ x: "50%", y: "50%" });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=300%",
        scrub: 1.0,
        pin: true,
        pinSpacing: true,
      }
    });

    // ────────────────────────────────────────────────────────
    // RITUAL 01: Full bleed image shrinks & text drifts in
    // ────────────────────────────────────────────────────────
    tl.to(p1ImgRef.current, {
      width: "55vw",
      height: "75vh",
      borderRadius: "40px",
      ease: "power2.inOut",
      duration: 1.2
    }, 0);

    tl.fromTo(p1TextRef.current,
      { opacity: 0, x: lang === "ar" ? 80 : -80 },
      { opacity: 1, x: 0, ease: "power2.out", duration: 1.0 },
      "-=0.6"
    );

    // ────────────────────────────────────────────────────────
    // RITUAL 02: Narrow architectural slit reveal
    // ────────────────────────────────────────────────────────
    // Compress previous panel, slide in next panel as a narrow slit that expands
    tl.fromTo(p2SlitRef.current,
      { clipPath: "polygon(48% 0, 52% 0, 52% 100%, 48% 100%)" },
      { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", ease: "power3.inOut", duration: 1.8 },
      "+=0.2"
    );

    tl.fromTo(p2TextRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, ease: "power2.out", duration: 1.2 },
      "-=0.8"
    );

    // ────────────────────────────────────────────────────────
    // RITUAL 03: Searchlight discovery in dark environment
    // ────────────────────────────────────────────────────────
    // Bring in Panel 3 by translating upward
    tl.fromTo(p3ContainerRef.current,
      { yPercent: 100 },
      { yPercent: 0, ease: "power2.inOut", duration: 1.5 },
      "+=0.2"
    );

    tl.fromTo(p3TextRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, ease: "power2.out", duration: 1.0 },
      "-=0.8"
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [lang]);

  // Handle searchlight mouse moving coordinates
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!p3ContainerRef.current) return;
    const rect = p3ContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x: `${x}px`, y: `${y}px` });
  };

  return (
    <div
      ref={containerRef}
      id="rituals"
      className="relative w-full h-screen overflow-hidden bg-[#FAF7F2]"
    >
      {/* ────────────────────────────────────────────────────────
          RITUAL 01: Massage (Shrinking Viewport & Floating Price)
          ──────────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 w-full h-full flex flex-col md:flex-row items-center justify-between bg-[#FAF7F2] z-10 px-6 md:px-12"
      >
        <div className="w-full h-full flex flex-col md:flex-row items-center justify-between gap-12 max-w-[1400px] mx-auto">
          {/* Asymmetric vertical naming rhythm */}
          <div
            ref={p1TextRef}
            className="w-full md:w-[40%] opacity-0 transition-all duration-700"
            style={{ textAlign: lang === "ar" ? "right" : "left" }}
          >
            <span className="text-xs uppercase tracking-widest text-[#D6B07A] font-mono">
              {lang === "ar" ? "الطقس الأول — التوازن" : "Ritual One — Serenity"}
            </span>
            <h3
              className="text-4xl md:text-7xl font-extralight text-[#231E19] mt-4 mb-6 leading-tight"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {lang === "ar" ? "مساج استرخائي" : "Serenity Massage"}
            </h3>
            <p
              className="text-base text-[#6E6457] leading-relaxed mb-8 font-light max-w-sm"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar"
                ? "٦٠ دقيقة من الانفصال التام. مساج علاجي بالزيوت الدافئة لفك الضغط واستعادة الصفاء."
                : "A 60-minute complete disconnect. Calibrated stroke patterns utilizing custom warm oils return you to center."}
            </p>
            {/* Price is subdued and floats */}
            <div className="flex items-center gap-6 mb-8 text-sm tracking-wider font-mono text-[#D6B07A]">
              <span>٦٠ {lang === "ar" ? "دقيقة" : "MINS"}</span>
              <span className="border-l border-[#D6B07A]/30 pl-6 text-[#231E19] font-bold">270 SAR</span>
            </div>
            <a
              href="#booking"
              className="inline-block px-8 py-3 rounded-full border border-[#231E19] text-[#231E19] text-xs uppercase tracking-widest hover:bg-[#231E19] hover:text-[#FAF7F2] transition-all duration-500 font-semibold"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "احجز جلستك" : "Book Ritual"}
            </a>
          </div>

          {/* Full bleed shrinking cover */}
          <div className="flex-grow h-full flex items-center justify-center relative">
            <div
              ref={p1ImgRef}
              className="w-screen h-screen absolute inset-0 bg-cover bg-center transition-all duration-[1200ms] will-change-transform"
              style={{
                backgroundImage: "url('/ritual_massage.png')",
              }}
            />
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          RITUAL 02: Moroccan Bath (Slit Clip Expansion Layout)
          ──────────────────────────────────────────────────────── */}
      <div
        ref={p2SlitRef}
        className="absolute inset-0 w-full h-full bg-[#EBE5DB] z-20 overflow-hidden"
        style={{ clipPath: "polygon(48% 0, 52% 0, 52% 100%, 48% 100%)" }}
      >
        <div className="w-full h-full flex flex-col md:flex-row items-center justify-between gap-12 max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Asymmetric layout: Image taking left-center */}
          <div className="w-full md:w-1/2 h-[60vh] md:h-[75vh] overflow-hidden rounded-3xl relative">
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: "url('/ritual_moroccan.png')",
              }}
            />
          </div>

          {/* Typography in the negative space (Right side) */}
          <div
            ref={p2TextRef}
            className="w-full md:w-5/12"
            style={{ textAlign: lang === "ar" ? "right" : "left" }}
          >
            <span className="text-xs uppercase tracking-widest text-[#A57E44] font-mono">
              {lang === "ar" ? "الطقس الثاني — التطهير" : "Ritual Two — Hammam"}
            </span>
            <h3
              className="text-4xl md:text-7xl font-extralight text-[#3E352B] mt-4 mb-6 leading-tight"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {lang === "ar" ? "حمام مغربي ملكي" : "Royal Hammam"}
            </h3>
            <p
              className="text-base text-[#6E6457] leading-relaxed mb-8 font-light max-w-sm"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar"
                ? "طقس تطهير شرقي متكامل لإزالة السموم والخلايا الميتة بالصابون الطبيعي وقناع الشعر المغذي."
                : "Deep body scrubbing using traditional Moroccan black soap and steam therapy, finished with a raw botanical clay wrap."}
            </p>
            <div className="flex items-center gap-6 mb-8 text-sm tracking-wider font-mono text-[#A57E44]">
              <span>٩٠ {lang === "ar" ? "دقيقة" : "MINS"}</span>
              <span className="border-l border-[#A57E44]/30 pl-6 text-[#3E352B] font-bold">350 SAR</span>
            </div>
            <a
              href="#booking"
              className="inline-block px-8 py-3 rounded-full border border-[#3E352B] text-[#3E352B] text-xs uppercase tracking-widest hover:bg-[#3E352B] hover:text-[#FAF7F2] transition-all duration-500 font-semibold"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "احجز الطقس" : "Book Hammam"}
            </a>
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          RITUAL 03: Skincare (Dark Searchlight Discovery Layout)
          ──────────────────────────────────────────────────────── */}
      <div
        ref={p3ContainerRef}
        onMouseMove={handleMouseMove}
        className="absolute inset-0 w-full h-full bg-[#181512] z-30 flex items-center justify-center overflow-hidden"
      >
        {/* Searchlight mask container */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center opacity-70 will-change-transform searchlight-overlay pointer-events-none"
          style={{
            backgroundImage: "url('/ritual_skincare.png')",
            // Map the cursor location variables
            "--mouse-x": mousePos.x,
            "--mouse-y": mousePos.y
          } as React.CSSProperties}
        />

        {/* Ambient shadow overlays */}
        <div className="absolute inset-0 bg-[#0F0D0B]/60 pointer-events-none" />

        {/* Floating details discovered in the dark */}
        <div
          ref={p3TextRef}
          className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 h-full flex flex-col justify-end pb-24"
        >
          <div
            className="w-full md:w-1/2 ml-auto"
            style={{ textAlign: lang === "ar" ? "right" : "left" }}
          >
            <span className="text-xs uppercase tracking-widest text-[#D6B07A] font-mono">
              {lang === "ar" ? "الطقس الثالث — النقاء" : "Ritual Three — Facial"}
            </span>
            <h3
              className="text-4xl md:text-7xl font-extralight text-[#FAF7F2] mt-4 mb-6 leading-tight"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {lang === "ar" ? "تنظيف البشرة الفاخر" : "Premium Facial"}
            </h3>
            <p
              className="text-base text-[#FAF7F2]/80 leading-relaxed mb-8 font-light max-w-sm"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar"
                ? "تقشير وسحب شوائب البشرة بالبخار والأجهزة المتقدمة، مع ترطيب مركز بالفيتامينات."
                : "Advanced pore extraction using vapor therapy, accompanied by deep vitamin-hyaluronic infusion and manual face sculpting."}
            </p>
            <div className="flex items-center gap-6 mb-8 text-sm tracking-wider font-mono text-[#D6B07A]">
              <span>٩٠ {lang === "ar" ? "دقيقة" : "MINS"}</span>
              <span className="border-l border-[#D6B07A]/30 pl-6 text-[#FAF7F2] font-bold">400 SAR</span>
            </div>
            <a
              href="#booking"
              className="inline-block px-10 py-3.5 rounded-full bg-[#D6B07A] text-[#231E19] text-xs uppercase tracking-widest hover:bg-[#FAF7F2] hover:text-[#231E19] transition-all duration-500 font-semibold shadow-lg shadow-[#D6B07A]/10"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "ابدأ تجربتك" : "Book Treatment"}
            </a>
          </div>
        </div>

        {/* Discovery instructions overlay */}
        <div className="absolute top-8 right-12 z-20 text-[9px] uppercase tracking-widest text-[#FAF7F2]/40 hidden md:block">
          {lang === "ar" ? "حرك الماوس لاستكشاف تفاصيل البشرة" : "Move cursor to search details"}
        </div>
      </div>
    </div>
  );
}
