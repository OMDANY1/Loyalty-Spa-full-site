"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/contexts/AppContext";

interface Tier {
  id: string;
  arName: string;
  enName: string;
  points: string;
  benefitsAr: string[];
  benefitsEn: string[];
  bgClass: string; // Dynamic CSS gradient/material mapping
  textClass: string;
}

export default function LoyaltyJourney() {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const orbRef = useRef<SVGCircleElement>(null);
  const [activeTier, setActiveTier] = useState(0);

  const tiers: Tier[] = [
    {
      id: "bronze",
      arName: "المسار النحاسي — البرونزي",
      enName: "Bronze Path — Raw & Earthy",
      points: "0 - 500",
      benefitsAr: ["خصم ٥٪ على كافة الخدمات", "هدية عيد ميلاد فاخرة", "قسيمة ترحيبية خاصة عند التسجيل"],
      benefitsEn: ["5% off all spa services", "Bespoke birthday gift certificate", "Exclusive welcome voucher"],
      bgClass: "material-bronze",
      textClass: "text-[#E8D4B5]"
    },
    {
      id: "silver",
      arName: "المسار الفضي — الانعكاس",
      enName: "Silver Path — Reflection",
      points: "501 - 1,500",
      benefitsAr: ["خصم ١٠٪ على كافة الخدمات", "أولوية الحجز في نهاية الأسبوع", "جلسات استشارية مجانية"],
      benefitsEn: ["10% off all spa services", "Priority weekend booking", "Complimentary wellness consult"],
      bgClass: "material-silver",
      textClass: "text-[#231E19]"
    },
    {
      id: "gold",
      arName: "المسار الذهبي — الدلال",
      enName: "Gold Path — Refined Direction",
      points: "1,501 - 5,000",
      benefitsAr: ["خصم ١٥٪ على كافة الخدمات", "دخول غير محدود لمرافق الاسترخاء", "جلسات إضافية مجانية شهرياً"],
      benefitsEn: ["15% off all spa services", "Unlimited relaxation facility access", "One complimentary add-on monthly"],
      bgClass: "material-gold",
      textClass: "text-[#3E352B]"
    },
    {
      id: "platinum",
      arName: "المسار البلاتيني — الفراغ والضوء",
      enName: "Platinum Circle — Maximum Restraint",
      points: "5,001+",
      benefitsAr: ["خصم ٢٠٪ على كافة الخدمات", "مستشار استشفاء شخصي مخصص", "جلسات سرية مخصصة لأعضاء الدائرة"],
      benefitsEn: ["20% off all spa services", "Personal dedicated wellness concierge", "Private after-hours sanctuary access"],
      bgClass: "material-platinum",
      textClass: "text-[#FAF7F2]"
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const path = pathRef.current;
    if (!path) return;

    const pathLength = path.getTotalLength();
    gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

    // Pin loyalty scene
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        scrub: 1.0,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress < 0.25) {
            setActiveTier(0);
          } else if (progress >= 0.25 && progress < 0.5) {
            setActiveTier(1);
          } else if (progress >= 0.5 && progress < 0.75) {
            setActiveTier(2);
          } else {
            setActiveTier(3);
          }
        }
      }
    });

    // 1. Draw ribbon path
    tl.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      duration: 3.0
    }, 0);

    // 2. Drive orb on the path
    tl.to({ val: 0 }, {
      val: 1,
      ease: "none",
      duration: 3.0,
      onUpdate: function() {
        const progressVal = this.targets()[0].val;
        const point = path.getPointAtLength(progressVal * pathLength);
        if (orbRef.current) {
          orbRef.current.setAttribute("cx", point.x.toString());
          orbRef.current.setAttribute("cy", point.y.toString());
        }
      }
    }, 0);

    // 3. Camera Panning / Tilting Effect (spatial tracking)
    // Scales and translates the camera container to follow the orb's movement!
    tl.fromTo(cameraRef.current,
      { scale: 1.0, rotate: 0, x: 0, y: 0 },
      { scale: 1.15, rotate: -2, x: 30, y: -20, ease: "power1.inOut", duration: 1.5 },
      0
    );

    tl.to(cameraRef.current, {
      scale: 1.0,
      rotate: 2,
      x: -40,
      y: 40,
      ease: "power1.inOut",
      duration: 1.5
    }, 1.5);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const activeTierData = tiers[activeTier];

  return (
    <section
      ref={containerRef}
      id="loyalty"
      className={`relative w-full h-screen overflow-hidden transition-all duration-[1200ms] ease-out ${activeTierData.bgClass} ${activeTierData.textClass}`}
    >
      {/* Motivated directional light beam */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#D6B07A]/10 to-transparent blur-[140px] pointer-events-none mix-blend-soft-light" />

      {/* Narrative Section Header */}
      <div className="absolute top-16 left-6 md:left-12 z-20">
        <span
          className="text-xs uppercase tracking-[0.25em] text-[#D6B07A] block mb-2 font-mono"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "المسار والرحلة" : "The Path of Return"}
        </span>
        <h2
          className="text-2xl md:text-5xl font-extralight leading-tight"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {lang === "ar" ? "رحلة العودة للذات" : "A Spatial Progression"}
        </h2>
      </div>

      {/* Camera/Viewport Tracking Container */}
      <div
        ref={cameraRef}
        className="w-full h-full flex flex-col md:flex-row items-center justify-between max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 transition-transform duration-700"
      >
        
        {/* Left: Spatial Ribbon Path SVG (6 cols) */}
        <div className="w-full md:w-1/2 h-[55vh] flex justify-center items-center relative">
          <svg viewBox="0 0 250 500" className="w-full h-full text-[#D6B07A] overflow-visible">
            {/* Ambient shadow gradient */}
            <path
              d="M 125 15 C 30 115, 220 230, 125 330 C 30 430, 220 450, 125 485"
              fill="none"
              stroke="rgba(0,0,0,0.15)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* The physical material path ribbon */}
            <path
              ref={pathRef}
              d="M 125 15 C 30 115, 220 230, 125 330 C 30 430, 220 450, 125 485"
              fill="none"
              stroke="url(#pathGradient)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            
            {/* Glowing gold marble pointer */}
            <circle ref={orbRef} cx="125" cy="15" r="8" fill="#FAF7F2" filter="drop-shadow(0px 0px 8px #D6B07A)" />

            {/* Gradient definition */}
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A57E44" />
                <stop offset="50%" stopColor="#E8D4B5" />
                <stop offset="100%" stopColor="#FAF7F2" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Right: Editorial Annotation Box (5 cols) */}
        <div className="w-full md:w-5/12 flex flex-col justify-center select-none">
          <div
            className="transition-all duration-[1000ms] ease-out"
            style={{ textAlign: lang === "ar" ? "right" : "left" }}
          >
            <span
              className="text-[9px] uppercase tracking-[0.3em] text-[#D6B07A] block mb-2 font-mono"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "المرحلة الحالية" : "Active State"}
            </span>

            <h3
              className="text-4xl md:text-6xl font-extralight mb-1 leading-tight"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {lang === "ar" ? activeTierData.arName : activeTierData.enName}
            </h3>

            <p className="text-xs tracking-[0.25em] text-[#D6B07A] font-mono mb-8">
              {activeTierData.points} {lang === "ar" ? "نقطة تراكمية" : "cumulative points"}
            </p>

            {/* Editorial inline annotations — No card background */}
            <div className="space-y-6">
              {(lang === "ar" ? activeTierData.benefitsAr : activeTierData.benefitsEn).map((benefit, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 border-l border-[#D6B07A]/25 pl-4 py-1"
                >
                  <span className="text-xs text-[#D6B07A] font-mono">0{idx + 1}</span>
                  <p
                    className="text-sm md:text-base font-light leading-relaxed opacity-95"
                    style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                  >
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Guide text */}
      <div className="absolute bottom-12 right-6 md:right-12 z-20 text-[9px] tracking-widest uppercase opacity-45">
        {lang === "ar" ? "اسحبي للأسفل للمضي في مسار الاسترجاع" : "Scroll down to advance path"}
      </div>
    </section>
  );
}
