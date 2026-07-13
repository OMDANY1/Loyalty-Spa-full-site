"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/contexts/AppContext";

interface Hotspot {
  id: number;
  top: string;
  left: string;
  arTitle: string;
  enTitle: string;
  arDesc: string;
  enDesc: string;
}

export default function InteractiveSpace() {
  const { lang } = useApp();
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const hotspots: Hotspot[] = [
    {
      id: 1,
      top: "35%",
      left: "25%",
      arTitle: "مساحات خاصة",
      enTitle: "Private Sanctuaries",
      arDesc: "أجنحة خاصة مصممة لتضمن لكِ العزلة والهدوء التام والخصوصية المطلقة.",
      enDesc: "Private suites meticulously configured to ensure absolute solitude and seclusion."
    },
    {
      id: 2,
      top: "60%",
      left: "60%",
      arTitle: "إضاءة صُممت للهدوء",
      enTitle: "Luminal Calm",
      arDesc: "إضاءة خافتة مدروسة بعناية تحاكي حركة الظلال والسكينة الطبيعية.",
      enDesc: "Soft, diffused lighting designed to replicate natural shadows and promote cerebral rest."
    },
    {
      id: 3,
      top: "45%",
      left: "75%",
      arTitle: "تفاصيل تشعر بها قبل أن تراها",
      enTitle: "Sensory Details",
      arDesc: "من ملمس الحجر الطبيعي الدافئ إلى نعومة الكتان الفاخر والأنسجة العضوية.",
      enDesc: "From the warm texture of natural stone to the drape of premium linen and organic fabrics."
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Parallax background zoom & pan on scroll
    gsap.fromTo(
      bgRef.current,
      { scale: 1.15, xPercent: -5 },
      {
        scale: 1.0,
        xPercent: 5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        }
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="space"
      className="relative w-full h-screen overflow-hidden bg-[#0F0D0B] flex items-center justify-center"
    >
      {/* Immersive Spa Interior Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-60 will-change-transform"
        style={{
          backgroundImage: "url('/spa_interior.png')",
        }}
      />

      {/* Shadow gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2] via-transparent to-[#0F0D0B] opacity-35" />
      <div className="absolute inset-0 bg-[#0F0D0B]/30" />

      {/* Scene Title */}
      <div className="absolute top-16 left-6 md:left-12 z-20 max-w-md">
        <span
          className="text-xs uppercase tracking-[0.2em] text-[#D6B07A] block mb-2"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "المساحة المادية" : "The Physical Space"}
        </span>
        <h2
          className="text-3xl md:text-5xl font-extralight text-[#FAF7F2] leading-tight"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {lang === "ar" ? "واحة تشعر بجمالها قبل أن تراها" : "A Sanctuary Felt Before Seen"}
        </h2>
      </div>

      {/* Hotspots Overlay */}
      <div className="absolute inset-0 z-10">
        {hotspots.map((spot) => (
          <div
            key={spot.id}
            className="absolute"
            style={{ top: spot.top, left: spot.left }}
          >
            {/* Glowing Trigger Pin */}
            <button
              onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
              className="relative w-6 h-6 flex items-center justify-center group focus:outline-none"
            >
              <span className="absolute w-full h-full bg-[#D6B07A]/40 rounded-full animate-ping opacity-75" />
              <span className="relative w-2.5 h-2.5 bg-[#D6B07A] rounded-full group-hover:scale-125 transition-transform duration-300" />
            </button>

            {/* Editorial Label Popover */}
            <AnimatePresence>
              {activeHotspot === spot.id && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 md:w-80 p-5 bg-[#181512]/90 border border-[#D6B07A]/25 rounded-2xl backdrop-blur-md text-[#FAF7F2] z-30 shadow-2xl"
                  style={{
                    direction: lang === "ar" ? "rtl" : "ltr",
                  }}
                >
                  <h4
                    className="text-sm font-semibold text-[#D6B07A] mb-1.5"
                    style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                  >
                    {lang === "ar" ? spot.arTitle : spot.enTitle}
                  </h4>
                  <p
                    className="text-xs text-[#E6DFD5]/80 leading-relaxed font-light"
                    style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                  >
                    {lang === "ar" ? spot.arDesc : spot.enDesc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Guide text */}
      <div className="absolute bottom-12 z-20 text-center text-[10px] md:text-xs text-[#FAF7F2]/40 tracking-widest uppercase">
        {lang === "ar" ? "اضغطي على الهوت سبوت لاستكشاف تفاصيل الملاذ" : "Interact with hotspots to explore our wellness retreat"}
      </div>
    </section>
  );
}
