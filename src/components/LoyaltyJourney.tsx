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
  bg: string;
  textColor: string;
}

export default function LoyaltyJourney() {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pointerRef = useRef<SVGCircleElement>(null);
  const pointerGlowRef = useRef<SVGCircleElement>(null);
  const [activeTier, setActiveTier] = useState<number>(0);

  const tiers: Tier[] = [
    {
      id: "bronze",
      arName: "برونزي",
      enName: "Bronze Tier",
      points: "0 - 500",
      benefitsAr: ["خصم ٥٪ على كافة الخدمات", "هدية فاخرة في عيد ميلادك", "قسيمة ترحيبية خاصة عند الانضمام"],
      benefitsEn: ["5% off all spa services", "Special luxury gift on your birthday", "Welcome discount voucher on sign-up"],
      bg: "#2A241F", // Deep copper/earth
      textColor: "#E8D4B5",
    },
    {
      id: "silver",
      arName: "فضي",
      enName: "Silver Tier",
      points: "501 - 1,500",
      benefitsAr: ["خصم ١٠٪ على كافة الخدمات", "أولوية الحجز وجلسات مخصصة", "هدية فاخرة في عيد ميلادك"],
      benefitsEn: ["10% off all spa services", "Priority booking window", "Special luxury gift on your birthday"],
      bg: "#C4B9A7", // Slate silver/sand
      textColor: "#231E19",
    },
    {
      id: "gold",
      arName: "ذهبي",
      enName: "Gold Tier",
      points: "1,501 - 5,000",
      benefitsAr: ["خصم ١٥٪ على كافة الخدمات", "دخول مجاني لمرافق الهدوء والمياه", "قسائم دعوة للأصدقاء مجانية"],
      benefitsEn: ["15% off all spa services", "Complimentary access to water facilities", "Guest pass vouchers for companions"],
      bg: "#FAF7F2", // Cream gold
      textColor: "#3E352B",
    },
    {
      id: "platinum",
      arName: "بلاتيني",
      enName: "Platinum Circle",
      points: "5,001+",
      benefitsAr: ["خصم ٢٠٪ على كافة الخدمات", "مستشار عافية خاص وتصميم باقات مخصصة", "علاجات حصرية لأعضاء الدائرة البلاتينية"],
      benefitsEn: ["20% off all spa services", "Personal dedicated wellness advisor", "Bespoke treatments & members-only rituals"],
      bg: "#0F0D0B", // Charcoal metallic
      textColor: "#FAF7F2",
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const path = pathRef.current;
    if (!path) return;

    const pathLength = path.getTotalLength();
    
    // Set up the path dasharray to trace it
    gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        scrub: 0.8,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          // Determine active tier based on scroll progress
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

    // 1. Animate path drawing and pointer location along the SVG path
    tl.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      duration: 3.0
    }, 0);

    // Track the pointer location along the path using GSAP motionpath-like manual positioning
    tl.to({ val: 0 }, {
      val: 1,
      ease: "none",
      duration: 3.0,
      onUpdate: function() {
        const progressVal = this.targets()[0].val;
        const point = path.getPointAtLength(progressVal * pathLength);
        if (pointerRef.current && pointerGlowRef.current) {
          pointerRef.current.setAttribute("cx", point.x.toString());
          pointerRef.current.setAttribute("cy", point.y.toString());
          pointerGlowRef.current.setAttribute("cx", point.x.toString());
          pointerGlowRef.current.setAttribute("cy", point.y.toString());
        }
      }
    }, 0);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const activeTierData = tiers[activeTier];

  return (
    <section
      ref={containerRef}
      id="loyalty"
      className="relative w-full h-screen overflow-hidden transition-colors duration-[1000ms] cubic-bezier(0.16, 1, 0.3, 1) flex items-center"
      style={{ backgroundColor: activeTierData.bg, color: activeTierData.textColor }}
    >
      {/* Narrative Section Header */}
      <div className="absolute top-16 left-6 md:left-12 z-20">
        <span
          className="text-xs uppercase tracking-[0.2em] text-[#D6B07A] block mb-2"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "برنامج الولاء" : "Loyalty Journey"}
        </span>
        <h2
          className="text-3xl md:text-5xl font-extralight leading-tight"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {lang === "ar" ? "كل زيارة تقربكِ أكثر" : "Every Visit Brings You Closer"}
        </h2>
      </div>

      {/* Viewport Splitting Grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full relative z-10">
        
        {/* Left Side: SVG Path Timeline Journey (6 cols) */}
        <div className="col-span-1 md:col-span-6 flex justify-center items-center h-[60vh]">
          <svg viewBox="0 0 300 500" className="w-full h-full text-[#D6B07A]">
            {/* Background path line */}
            <path
              d="M 150 20 Q 50 120, 150 220 T 150 420 Q 250 450, 150 480"
              fill="none"
              stroke={activeTierData.id === "platinum" ? "#FAF7F2" : "#3E352B"}
              strokeWidth="2"
              opacity="0.1"
            />
            {/* Active drawn path line */}
            <path
              ref={pathRef}
              d="M 150 20 Q 50 120, 150 220 T 150 420 Q 250 450, 150 480"
              fill="none"
              stroke="#D6B07A"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            
            {/* Interactive static nodes along path */}
            <circle cx="150" cy="20" r="6" fill="#D6B07A" />
            <circle cx="118" cy="180" r="6" fill="#D6B07A" />
            <circle cx="150" cy="320" r="6" fill="#D6B07A" />
            <circle cx="150" cy="480" r="6" fill="#D6B07A" />

            {/* Glowing Tracker Marble */}
            <circle ref={pointerGlowRef} cx="150" cy="20" r="14" fill="#D6B07A" opacity="0.3" className="animate-pulse" />
            <circle ref={pointerRef} cx="150" cy="20" r="6" fill="#FAF7F2" />
          </svg>
        </div>

        {/* Right Side: Environment Benefits Card (6 cols) */}
        <div className="col-span-1 md:col-span-6 flex flex-col justify-center h-full">
          <div
            className="p-8 md:p-12 rounded-3xl border transition-all duration-[800ms] ease-in-out backdrop-blur-md"
            style={{
              borderColor: activeTierData.id === "platinum" ? "rgba(254,247,242,0.15)" : "rgba(35,30,25,0.1)",
              backgroundColor: activeTierData.id === "platinum" ? "rgba(254,247,242,0.03)" : "rgba(35,30,25,0.03)",
              textAlign: lang === "ar" ? "right" : "left"
            }}
          >
            <span
              className="text-xs uppercase tracking-widest text-[#D6B07A] block mb-2"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "المستوى الحالي" : "Current Environment"}
            </span>

            <h3
              className="text-4xl md:text-6xl font-light mb-1"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {lang === "ar" ? activeTierData.arName : activeTierData.enName}
            </h3>

            <p className="text-xs tracking-widest text-[#D6B07A] mb-8">
              {activeTierData.points} {lang === "ar" ? "نقطة" : "Points"}
            </p>

            <ul className="space-y-4">
              {(lang === "ar" ? activeTierData.benefitsAr : activeTierData.benefitsEn).map((benefit, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm md:text-base font-light"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                >
                  <span className="text-[#D6B07A] mt-1.5">•</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      <div className="absolute bottom-12 right-6 md:right-12 z-20 text-[10px] tracking-widest uppercase opacity-40">
        {lang === "ar" ? "اسحبي للأسفل للمضي في المسار" : "Scroll down to advance the path"}
      </div>
    </section>
  );
}
