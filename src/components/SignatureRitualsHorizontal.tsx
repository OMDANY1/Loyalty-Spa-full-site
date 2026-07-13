"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/contexts/AppContext";

export default function SignatureRitualsHorizontal() {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const panel1Ref = useRef<HTMLDivElement>(null);
  const p1ImgRef = useRef<HTMLDivElement>(null);
  const p1TextRef = useRef<HTMLDivElement>(null);

  const panel2Ref = useRef<HTMLDivElement>(null);
  const p2ImgRef = useRef<HTMLDivElement>(null);
  const p2TextRef = useRef<HTMLDivElement>(null);

  const panel3Ref = useRef<HTMLDivElement>(null);
  const p3ImgRef = useRef<HTMLDivElement>(null);
  const p3TextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    // Pin the entire rituals showcase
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
    // PANEL 1 ANIMATION: Image shrinks, text slides in
    // ────────────────────────────────────────────────────────
    tl.to(p1ImgRef.current, {
      width: "50vw",
      height: "75vh",
      borderRadius: "24px",
      ease: "power2.inOut",
      duration: 1.2
    }, 0);

    tl.to(p1TextRef.current, {
      opacity: 1,
      x: 0,
      ease: "power2.out",
      duration: 1.0
    }, "-=0.8");

    // ────────────────────────────────────────────────────────
    // PANEL 2 ANIMATION: Slices up from bottom
    // ────────────────────────────────────────────────────────
    tl.fromTo(panel2Ref.current,
      { yPercent: 100 },
      { yPercent: 0, ease: "power2.inOut", duration: 1.5 },
      "+=0.2"
    );

    tl.fromTo(p2ImgRef.current,
      { scale: 1.3 },
      { scale: 1.0, ease: "power2.out", duration: 1.5 },
      "-=1.5"
    );

    tl.fromTo(p2TextRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, ease: "power2.out", duration: 1.0 },
      "-=0.8"
    );

    // ────────────────────────────────────────────────────────
    // PANEL 3 ANIMATION: Diagonal Sweep mask reveal
    // ────────────────────────────────────────────────────────
    tl.fromTo(panel3Ref.current,
      { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" },
      { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", ease: "power3.inOut", duration: 1.8 },
      "+=0.2"
    );

    tl.fromTo(p3ImgRef.current,
      { scale: 1.2 },
      { scale: 1.0, ease: "power2.out", duration: 1.8 },
      "-=1.8"
    );

    tl.fromTo(p3TextRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, ease: "power2.out", duration: 1.2 },
      "-=1.0"
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="rituals"
      className="relative w-full h-screen overflow-hidden bg-[#FAF7F2]"
    >
      {/* ────────────────────────────────────────────────────────
          PANEL 1: Massage (Shrinking Image layout)
          ──────────────────────────────────────────────────────── */}
      <div
        ref={panel1Ref}
        className="absolute inset-0 w-full h-full flex flex-col md:flex-row items-center justify-center bg-[#FAF7F2] z-10 px-6 md:px-12"
      >
        <div className="w-full h-full flex flex-col md:flex-row items-center justify-between gap-12 max-w-[1400px] mx-auto">
          {/* Left / Right text container */}
          <div
            ref={p1TextRef}
            className="w-full md:w-1/3 opacity-0 translate-x-[-50px] transition-all duration-700"
            style={{ textAlign: lang === "ar" ? "right" : "left" }}
          >
            <span className="text-xs uppercase tracking-widest text-[#D6B07A]">
              {lang === "ar" ? "الطقس الأول" : "Ritual One"}
            </span>
            <h3
              className="text-4xl md:text-6xl font-light text-[#231E19] mt-2 mb-4"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {lang === "ar" ? "مساج استرخائي" : "Serenity Massage"}
            </h3>
            <p
              className="text-base text-[#6E6457] leading-relaxed mb-6 font-light"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar"
                ? "٦٠ دقيقة من الانفصال الكامل عن كل شيء. نغمر جسدك بالزيوت العطرية العضوية لإعادة التوازن الروحي والجسدي."
                : "60 minutes of absolute detachment. Restorative strokes with organic oils return your body to balance."}
            </p>
            <div className="flex items-center gap-6 mb-8 text-lg font-semibold text-[#231E19]">
              <span>٦٠ {lang === "ar" ? "دقيقة" : "mins"}</span>
              <span className="text-[#D6B07A]">270 SAR</span>
            </div>
            <a
              href="#booking"
              className="inline-block px-8 py-3 rounded-full border border-[#231E19] text-[#231E19] text-xs uppercase tracking-widest hover:bg-[#231E19] hover:text-[#FAF7F2] transition-all duration-500"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "حجز الجلسة" : "Book Ritual"}
            </a>
          </div>

          {/* Central Image Container - Starts full screen */}
          <div className="flex-1 flex items-center justify-center">
            <div
              ref={p1ImgRef}
              className="w-screen h-screen absolute inset-0 bg-cover bg-center transition-all duration-700 will-change-transform"
              style={{
                backgroundImage: "url('/ritual_massage.png')",
              }}
            />
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          PANEL 2: Moroccan Bath (Slicing Vertical block layout)
          ──────────────────────────────────────────────────────── */}
      <div
        ref={panel2Ref}
        className="absolute inset-0 w-full h-full bg-[#EBE5DB] z-20 flex flex-col md:flex-row items-center justify-between"
      >
        <div className="w-full h-full flex flex-col md:flex-row items-center justify-between gap-12 max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Slicing right half image */}
          <div className="w-full md:w-1/2 h-[60vh] md:h-[80vh] overflow-hidden rounded-3xl relative">
            <div
              ref={p2ImgRef}
              className="absolute inset-0 w-full h-full bg-cover bg-center will-change-transform"
              style={{
                backgroundImage: "url('/ritual_moroccan.png')",
              }}
            />
          </div>

          {/* Left half text */}
          <div
            ref={p2TextRef}
            className="w-full md:w-5/12 text-left"
            style={{ textAlign: lang === "ar" ? "right" : "left" }}
          >
            <span className="text-xs uppercase tracking-widest text-[#A57E44]">
              {lang === "ar" ? "الطقس الثاني" : "Ritual Two"}
            </span>
            <h3
              className="text-4xl md:text-6xl font-light text-[#3E352B] mt-2 mb-4"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {lang === "ar" ? "حمام مغربي ملكي" : "Royal Hammam"}
            </h3>
            <p
              className="text-base text-[#6E6457] leading-relaxed mb-6 font-light"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar"
                ? "طقس تطهير شرقي متكامل. يزيل السموم ويرطب الخلايا باستخدام الصابون البلدي الطبيعي، مع مساج مهدئ لمدة ١٠ دقائق."
                : "A grand purification tradition. Softens and detoxifies the skin with pure olive-oil soap, paired with a gentle 10-minute scalp massage."}
            </p>
            <div className="flex items-center gap-6 mb-8 text-lg font-semibold text-[#3E352B]">
              <span>٩٠ {lang === "ar" ? "دقيقة" : "mins"}</span>
              <span className="text-[#A57E44]">350 SAR</span>
            </div>
            <a
              href="#booking"
              className="inline-block px-8 py-3 rounded-full border border-[#3E352B] text-[#3E352B] text-xs uppercase tracking-widest hover:bg-[#3E352B] hover:text-[#FAF7F2] transition-all duration-500"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "حجز الحمام" : "Book Hammam"}
            </a>
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          PANEL 3: Skincare (Diagonal Sweep Reveal layout)
          ──────────────────────────────────────────────────────── */}
      <div
        ref={panel3Ref}
        className="absolute inset-0 w-full h-full bg-[#2A241F] z-30 flex items-center justify-center overflow-hidden"
        style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
      >
        {/* Full view image background */}
        <div
          ref={p3ImgRef}
          className="absolute inset-0 w-full h-full bg-cover bg-center opacity-40 will-change-transform scale-[1.2]"
          style={{
            backgroundImage: "url('/ritual_skincare.png')",
          }}
        />

        {/* Text overlay - Off-grid, bottom left/right asymmetric */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A241F] via-[#2A241F]/30 to-transparent" />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 h-full flex flex-col justify-end pb-24">
          <div
            ref={p3TextRef}
            className="w-full md:w-1/2 ml-auto"
            style={{ textAlign: lang === "ar" ? "right" : "left" }}
          >
            <span className="text-xs uppercase tracking-widest text-[#D6B07A]">
              {lang === "ar" ? "الطقس الثالث" : "Ritual Three"}
            </span>
            <h3
              className="text-4xl md:text-7xl font-extralight text-[#FAF7F2] mt-2 mb-4"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {lang === "ar" ? "تنظيف البشرة الفاخر" : "Premium Facial"}
            </h3>
            <p
              className="text-base md:text-lg text-[#FAF7F2]/80 leading-relaxed mb-6 font-light max-w-lg"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar"
                ? "جلسة نضارة عميقة للبشرة باستخدام البخار وأجهزة سحب الدهون والترطيب المكثف بالفيتامينات وحمض الهيالورونيك."
                : "A deep radiance session incorporating steam extraction, hydration serums, vitamins, and specialized lifting massage."}
            </p>
            <div className="flex items-center gap-6 mb-8 text-lg font-semibold text-[#FAF7F2]">
              <span>٩٠ {lang === "ar" ? "دقيقة" : "mins"}</span>
              <span className="text-[#D6B07A]">400 SAR</span>
            </div>
            <a
              href="#booking"
              className="inline-block px-10 py-3.5 rounded-full bg-[#D6B07A] text-[#2A241F] text-xs uppercase tracking-widest hover:bg-[#FAF7F2] transition-all duration-500 shadow-lg shadow-[#D6B07A]/10 font-semibold"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "احجز جلستك" : "Book Treatment"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
