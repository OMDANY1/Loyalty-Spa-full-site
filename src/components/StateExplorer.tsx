"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/contexts/AppContext";

interface StateItem {
  id: string;
  arText: string;
  enText: string;
  color: string;
  textColor: string;
  recAr: { name: string; desc: string; duration: string; price: string };
  recEn: { name: string; desc: string; duration: string; price: string };
}

export default function StateExplorer() {
  const { lang } = useApp();
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const states: StateItem[] = [
    {
      id: "calm",
      arText: "أحتاج أن أهدأ",
      enText: "I need to calm down",
      color: "bg-[#3F4234]", // Olive Green
      textColor: "text-[#FAF7F2]",
      recAr: {
        name: "مساج استرخائي كامل",
        desc: "جلسة عميقة بالزيوت الطبيعية الساخنة للتخلص التام من التوتر.",
        duration: "٦٠ دقيقة",
        price: "٢٧٠ ر.س"
      },
      recEn: {
        name: "Full Relaxation Massage",
        desc: "A deep therapeutic session with warm organic oils to dissolve tension.",
        duration: "60 mins",
        price: "270 SAR"
      }
    },
    {
      id: "exhausted",
      arText: "أشعر بالإرهاق",
      enText: "I feel exhausted",
      color: "bg-[#2A241F]", // Earthy Brown
      textColor: "text-[#FAF7F2]",
      recAr: {
        name: "الحمام المغربي الملكي",
        desc: "طقس تطهير كامل للبشرة يزيل الخلايا الميتة ويعيد الحيوية.",
        duration: "٩٠ دقيقة",
        price: "٣٥٠ ر.س"
      },
      recEn: {
        name: "Royal Moroccan Bath",
        desc: "A full skin purification ritual that removes dead skin and restores vitality.",
        duration: "90 mins",
        price: "350 SAR"
      }
    },
    {
      id: "energy",
      arText: "أحتاج لاستعادة طاقتي",
      enText: "I need to restore energy",
      color: "bg-[#EBE5DB]", // Clay Warm
      textColor: "text-[#231E19]",
      recAr: {
        name: "ديتوكس فروة الرأس والترميم",
        desc: "جلسة تنظيف وتغذية عميقة للشعر تعيد اللمعان وتنشط الدورة الدموية.",
        duration: "٧٥ دقيقة",
        price: "٣٠٠ ر.س"
      },
      recEn: {
        name: "Scalp Detox & Restoration",
        desc: "A deep cleansing and nourishing session to restore shine and stimulate follicles.",
        duration: "75 mins",
        price: "300 SAR"
      }
    },
    {
      id: "myself",
      arText: "أريد وقتًا لنفسي",
      enText: "I want time for myself",
      color: "bg-[#C4B9A7]", // Slate Sand
      textColor: "text-[#231E19]",
      recAr: {
        name: "المساج الملكي الطويل",
        desc: "١٢٠ دقيقة من الانفصال التام عن العالم الخارجي والتركيز على ذاتك.",
        duration: "١٢٠ دقيقة",
        price: "٤٥٠ ر.س"
      },
      recEn: {
        name: "The Royal Extended Massage",
        desc: "120 minutes of complete detachment from the outside world, centered on self.",
        duration: "120 mins",
        price: "450 SAR"
      }
    },
    {
      id: "special",
      arText: "أستعد لمناسبة خاصة",
      enText: "Preparing for a special day",
      color: "bg-[#FAF7F2]", // Light Sand
      textColor: "text-[#3E352B]",
      recAr: {
        name: "تنظيف البشرة الفاخر",
        desc: "علاج متكامل بالأجهزة المغذية لتقشير البشرة وسحب الشوائب ونحت الوجه.",
        duration: "٩٠ دقيقة",
        price: "٤٠٠ ر.س"
      },
      recEn: {
        name: "Premium Facial Cleansing",
        desc: "Integrated device therapy to peel, clean pores, extract impurities, and lift facial skin.",
        duration: "90 mins",
        price: "400 SAR"
      }
    }
  ];

  const handleStateSelect = (id: string) => {
    setSelectedState(selectedState === id ? null : id);
  };

  const selectedItem = states.find((s) => s.id === selectedState);
  const activeBg = selectedItem ? selectedItem.color : "bg-[#FAF7F2]";
  const activeTextColor = selectedItem ? selectedItem.textColor : "text-[#231E19]";

  return (
    <section
      ref={containerRef}
      id="state-explorer"
      className={`relative w-full min-h-screen py-24 flex flex-col justify-between transition-colors duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1) ${activeBg} ${activeTextColor} overflow-hidden`}
    >
      {/* Decorative ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D6B07A]/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Narrative Section Label */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full text-center">
        <span
          className="text-xs uppercase tracking-[0.25em] text-[#D6B07A] block mb-3"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "الاستكشاف الوجداني" : "Emotional Discovery"}
        </span>
        <h2
          className="text-3xl md:text-5xl font-extralight tracking-wide"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {lang === "ar" ? "ماذا يحتاج جسدك اليوم؟" : "What does your body need today?"}
        </h2>
      </div>

      {/* Floating Typographic States Container */}
      <div className="relative flex-grow flex flex-col items-center justify-center gap-10 py-16">
        <AnimatePresence mode="wait">
          {!selectedState ? (
            <motion.div
              key="states-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-6 md:gap-10 select-none z-10 w-full"
            >
              {states.map((state, idx) => {
                const label = lang === "ar" ? state.arText : state.enText;
                return (
                  <motion.button
                    key={state.id}
                    onClick={() => handleStateSelect(state.id)}
                    whileHover={{ scale: 1.08, letterSpacing: "0.08em" }}
                    className="text-2xl md:text-5xl font-extralight tracking-widest cursor-pointer text-[#3E352B]/60 hover:text-[#D6B07A] transition-colors focus:outline-none"
                    style={{
                      fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
                    }}
                  >
                    {label}
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="recommendation-view"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl px-6 text-center flex flex-col items-center justify-center z-10"
            >
              {/* Back selector */}
              <button
                onClick={() => setSelectedState(null)}
                className="text-xs uppercase tracking-widest text-[#D6B07A] mb-8 hover:underline focus:outline-none"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "← العودة للاستكشاف" : "← Back to explorer"}
              </button>

              <span
                className="text-xs uppercase tracking-[0.2em] text-[#D6B07A] mb-2"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "تجربتك المقترحة" : "Your Recommended Experience"}
              </span>

              <h3
                className="text-3xl md:text-5xl font-light mb-4 text-[#FAF7F2]"
                style={{
                  fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
                  color: selectedItem?.id === "special" || selectedItem?.id === "energy" ? "#231E19" : "#FAF7F2"
                }}
              >
                {lang === "ar" ? selectedItem?.recAr.name : selectedItem?.recEn.name}
              </h3>

              <p
                className="text-sm md:text-lg font-light leading-relaxed max-w-lg mb-8 opacity-80"
                style={{
                  fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)",
                }}
              >
                {lang === "ar" ? selectedItem?.recAr.desc : selectedItem?.recEn.desc}
              </p>

              <div className="flex items-center gap-6 justify-center text-sm font-semibold tracking-wider mb-10">
                <span className="px-4 py-2 border border-current/20 rounded-full">
                  {lang === "ar" ? selectedItem?.recAr.duration : selectedItem?.recEn.duration}
                </span>
                <span className="px-4 py-2 border border-current/20 bg-current/5 rounded-full text-[#D6B07A]">
                  {lang === "ar" ? selectedItem?.recAr.price : selectedItem?.recEn.price}
                </span>
              </div>

              {/* Seamless booking trigger */}
              <a
                href="#booking"
                className={`px-10 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest transition-all duration-700 ease-in-out shadow-xl ${
                  selectedItem?.id === "special" || selectedItem?.id === "energy"
                    ? "bg-[#231E19] text-[#FAF7F2] hover:bg-[#D6B07A] hover:text-[#231E19] shadow-[#231E19]/10"
                    : "bg-[#FAF7F2] text-[#231E19] hover:bg-[#D6B07A] hover:text-[#231E19] shadow-[#FAF7F2]/10"
                }`}
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "احجز تجربتك الآن" : "Book Experience Now"}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full text-center text-xs opacity-40 font-light max-w-xs mx-auto">
        {lang === "ar"
          ? "المس حالتك المزاجية لتكتشف ما ينقلك للهدوء."
          : "Tap your emotional state to reveal the path to serenity."}
      </div>
    </section>
  );
}
