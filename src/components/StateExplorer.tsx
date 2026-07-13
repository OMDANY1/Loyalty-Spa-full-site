"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/contexts/AppContext";
import { gsap } from "gsap";

interface StateItem {
  id: string;
  arText: string;
  enText: string;
  color: string;
  xPos: string; // Asymmetric styling positions
  yPos: string;
  baseSize: string;
  baseBlur: string;
  baseOpacity: number;
  bgImage: string; // Image revealed inside the text mask
  recAr: { name: string; desc: string; duration: string; price: string };
  recEn: { name: string; desc: string; duration: string; price: string };
}

export default function StateExplorer() {
  const { lang } = useApp();
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLButtonElement[]>([]);
  const lightRef = useRef<HTMLDivElement>(null);

  const states: StateItem[] = [
    {
      id: "calm",
      arText: "أحتاج أن أهدأ",
      enText: "I need to calm down",
      color: "bg-[#3F4234]", // Olive Green
      xPos: "left-[10%] md:left-[12%]",
      yPos: "top-[25%]",
      baseSize: "text-3xl md:text-6xl",
      baseBlur: "blur(0px)",
      baseOpacity: 0.9,
      bgImage: "/ritual_massage.png",
      recAr: { name: "مساج استرخائي عميق", desc: "جلسة للتخلص التام من التوتر بالزيوت العطرية.", duration: "٦٠ دقيقة", price: "٢٧٠ ر.س" },
      recEn: { name: "Deep Serenity Massage", desc: "A full sensory session with organic warm oils to melt stress.", duration: "60 mins", price: "270 SAR" }
    },
    {
      id: "exhausted",
      arText: "أشعر بالإرهاق",
      enText: "I feel exhausted",
      color: "bg-[#2A241F]", // Earthy Brown
      xPos: "right-[8%] md:right-[15%]",
      yPos: "top-[32%]",
      baseSize: "text-2xl md:text-5xl",
      baseBlur: "blur(2px)",
      baseOpacity: 0.5,
      bgImage: "/ritual_moroccan.png",
      recAr: { name: "حمام مغربي ملكي مهدئ", desc: "طقس تطهير شرقي يزيل السموم ويرطب الخلايا.", duration: "٩٠ دقيقة", price: "٣٥٠ ر.س" },
      recEn: { name: "Royal Moroccan Bath", desc: "Purifying hammam scrub followed by custom botanical body wrap.", duration: "90 mins", price: "350 SAR" }
    },
    {
      id: "energy",
      arText: "أحتاج لاستعادة طاقتي",
      enText: "I need to restore energy",
      color: "bg-[#EBE5DB]", // Clay Warm
      xPos: "left-[15%] md:left-[18%]",
      yPos: "bottom-[30%]",
      baseSize: "text-3xl md:text-5xl",
      baseBlur: "blur(1px)",
      baseOpacity: 0.7,
      bgImage: "/ritual_skincare.png",
      recAr: { name: "جلسة الترميم الديتوكس", desc: "تغذية عميقة لفروة الرأس تعيد اللمعان وتنشط الدورة.", duration: "٧٥ دقيقة", price: "٣٠٠ ر.س" },
      recEn: { name: "Scalp Detox & Restoration", desc: "A purifying follicle stimulation treatment utilizing organic herbs.", duration: "75 mins", price: "300 SAR" }
    },
    {
      id: "myself",
      arText: "أريد وقتًا لنفسي",
      enText: "I want time for myself",
      color: "bg-[#C4B9A7]", // Slate Sand
      xPos: "left-[45%] md:left-[40%]",
      yPos: "top-[55%]",
      baseSize: "text-2xl md:text-4xl",
      baseBlur: "blur(3px)",
      baseOpacity: 0.4,
      bgImage: "/ritual_massage.png",
      recAr: { name: "المساج الملكي الطويل", desc: "١٢٠ دقيقة من الانفصال التام والتركيز على ذاتك.", duration: "١٢٠ دقيقة", price: "٤٥٠ ر.س" },
      recEn: { name: "Royal Extended Massage", desc: "Two complete hours of slow, restorative touch in deep silence.", duration: "120 mins", price: "450 SAR" }
    },
    {
      id: "special",
      arText: "أستعد لمناسبة خاصة",
      enText: "Preparing for a special day",
      color: "bg-[#FAF7F2]", // Light Sand
      xPos: "right-[12%] md:right-[20%]",
      yPos: "bottom-[22%]",
      baseSize: "text-3xl md:text-5xl",
      baseBlur: "blur(0px)",
      baseOpacity: 0.85,
      bgImage: "/ritual_skincare.png",
      recAr: { name: "تنظيف البشرة الفاخر", desc: "علاج متطور لصفاء البشرة ونحت الملامح بأحدث الأجهزة.", duration: "٩٠ دقيقة", price: "٤٠٠ ر.س" },
      recEn: { name: "Premium Facial Cleansing", desc: "Intensive moisture infusion and diagnostic facial lift.", duration: "90 mins", price: "400 SAR" }
    }
  ];

  // Cursor proximity physics logic (Desktop only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (selectedState) return;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Track ambient light cursor follow
      if (lightRef.current) {
        gsap.to(lightRef.current, {
          x: mouseX - 250,
          y: mouseY - 250,
          duration: 1.5,
          ease: "power2.out"
        });
      }

      // Calculate distance for word offsets and focus shifts
      wordsRef.current.forEach((word) => {
        if (!word) return;
        const rect = word.getBoundingClientRect();
        const wordX = rect.left + rect.width / 2;
        const wordY = rect.top + rect.height / 2;

        const distance = Math.hypot(mouseX - wordX, mouseY - wordY);

        if (distance < 300) {
          const power = (300 - distance) / 300; // 0 to 1
          const offsetX = (mouseX - wordX) * 0.08 * power;
          const offsetY = (mouseY - wordY) * 0.08 * power;

          gsap.to(word, {
            x: offsetX,
            y: offsetY,
            filter: `blur(${Math.max(0, (distance - 80) * 0.015)}px)`,
            opacity: 0.5 + 0.45 * power,
            duration: 0.6,
            ease: "power2.out"
          });
        } else {
          // Reset to base styling
          const stateId = word.getAttribute("data-id");
          const stateData = states.find(s => s.id === stateId);
          if (stateData) {
            gsap.to(word, {
              x: 0,
              y: 0,
              filter: stateData.baseBlur,
              opacity: stateData.baseOpacity,
              duration: 0.8
            });
          }
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [selectedState, states]);

  const selectedItem = states.find((s) => s.id === selectedState);
  const activeBg = selectedItem ? selectedItem.color : "bg-[#FAF7F2]";
  const activeTextColor = selectedItem ? "text-[#FAF7F2]" : "text-[#231E19]";

  return (
    <section
      ref={containerRef}
      id="state-explorer"
      className={`relative w-full h-screen transition-colors duration-[1500ms] cubic-bezier(0.16, 1, 0.3, 1) ${activeBg} ${activeTextColor} overflow-hidden`}
    >
      {/* Motivated dynamic cursor ambient light */}
      <div
        ref={lightRef}
        className="absolute w-[500px] h-[500px] rounded-full blur-[140px] bg-[#D6B07A]/5 pointer-events-none mix-blend-soft-light"
        style={{ left: 0, top: 0 }}
      />

      {/* Narrative Section Header - Only visible when explorer is idle */}
      <div className={`absolute top-16 left-6 md:left-12 z-20 transition-opacity duration-1000 ${selectedState ? "opacity-0" : "opacity-100"}`}>
        <span
          className="text-xs uppercase tracking-[0.25em] text-[#D6B07A] block mb-2"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "الاستكشاف الوجداني" : "Emotional Discovery"}
        </span>
        <h2
          className="text-2xl md:text-4xl font-extralight tracking-wide leading-tight"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {lang === "ar" ? "ماذا يحتاج جسدك اليوم؟" : "What does your body need?"}
        </h2>
      </div>

      {/* ────────────────────────────────────────────────────────
          SPATIAL TYPOGRAPHIC FIELD (Idle State)
          ──────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence>
          {!selectedState && (
            <motion.div
              key="spatial-field"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 w-full h-full"
            >
              {states.map((state, idx) => {
                const label = lang === "ar" ? state.arText : state.enText;
                return (
                  <button
                    key={state.id}
                    ref={(el) => {
                      if (el) wordsRef.current[idx] = el;
                    }}
                    data-id={state.id}
                    onClick={() => setSelectedState(state.id)}
                    className={`absolute ${state.xPos} ${state.yPos} ${state.baseSize} font-extralight tracking-widest cursor-pointer text-[#3E352B] hover:text-[#D6B07A] transition-colors focus:outline-none select-none`}
                    style={{
                      fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
                      opacity: state.baseOpacity,
                      filter: state.baseBlur
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ────────────────────────────────────────────────────────
          CINEMATIC MASK REVEAL (Selected State)
          ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedState && selectedItem && (
          <motion.div
            key="mask-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center z-30"
          >
            {/* Back to explorer trigger */}
            <button
              onClick={() => setSelectedState(null)}
              className="absolute top-24 text-xs uppercase tracking-widest text-[#D6B07A] hover:underline focus:outline-none z-40"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
            >
              {lang === "ar" ? "← العودة للمسارات" : "← Back to explorer"}
            </button>

            {/* Cinematic Image Mask Overlay of Selected Mood Text */}
            <div className="relative w-full text-center px-4 overflow-hidden py-10 flex flex-col items-center justify-center">
              <motion.h3
                initial={{ scale: 0.85, filter: "blur(10px)" }}
                animate={{ scale: 1.0, filter: "blur(0px)" }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl md:text-9xl font-bold tracking-widest text-mask-reveal select-none uppercase"
                style={{
                  fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
                  backgroundImage: `url(${selectedItem.bgImage})`,
                  WebkitBackgroundClip: "text",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  lineHeight: 1.2
                }}
              >
                {lang === "ar" ? selectedItem.arText : selectedItem.enText}
              </motion.h3>
            </div>

            {/* Recommended Wellness Ritual - Emerging below */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-center px-6 mt-8 flex flex-col items-center"
            >
              <span
                className="text-xs uppercase tracking-[0.2em] text-[#D6B07A] mb-3 block"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "الطقس الموصى به" : "Recommended Curated Ritual"}
              </span>

              <h4
                className="text-2xl md:text-3xl font-light text-[#FAF7F2] mb-3"
                style={{
                  fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
                  color: selectedItem.id === "special" || selectedItem.id === "energy" ? "#231E19" : "#FAF7F2"
                }}
              >
                {lang === "ar" ? selectedItem.recAr.name : selectedItem.recEn.name}
              </h4>

              <p
                className="text-sm md:text-base font-light opacity-80 leading-relaxed mb-6"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? selectedItem.recAr.desc : selectedItem.recEn.desc}
              </p>

              <div className="flex items-center gap-6 justify-center text-xs tracking-wider font-semibold mb-8">
                <span className="px-4 py-2 border border-current/20 rounded-full">
                  {lang === "ar" ? selectedItem.recAr.duration : selectedItem.recEn.duration}
                </span>
                <span className="px-4 py-2 border border-current/20 bg-current/5 rounded-full text-[#D6B07A]">
                  {lang === "ar" ? selectedItem.recAr.price : selectedItem.recEn.price}
                </span>
              </div>

              {/* Spatial booking anchor */}
              <a
                href="#booking"
                className={`px-10 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-700 ease-in-out ${
                  selectedItem.id === "special" || selectedItem.id === "energy"
                    ? "bg-[#231E19] text-[#FAF7F2] hover:bg-[#D6B07A] hover:text-[#231E19]"
                    : "bg-[#FAF7F2] text-[#231E19] hover:bg-[#D6B07A] hover:text-[#231E19]"
                }`}
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "ابدأ هذا الطقس" : "Begin This Ritual"}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
