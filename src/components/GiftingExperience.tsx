"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/contexts/AppContext";

interface Step {
  id: number;
  arQuestion: string;
  enQuestion: string;
  key: string;
  options: { ar: string; en: string; val: string }[];
}

export default function GiftingExperience() {
  const { lang } = useApp();
  const cardRef = useRef<HTMLDivElement>(null);
  
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({
    recipient: "",
    occasion: "",
    feeling: ""
  });
  
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glossPos, setGlossPos] = useState({ x: 50, y: 50 });

  const steps: Step[] = [
    {
      id: 0,
      arQuestion: "لمن الهدية؟",
      enQuestion: "Who is this gift for?",
      key: "recipient",
      options: [
        { ar: "شريكة حياتي", en: "My Partner", val: "partner" },
        { ar: "والدتي العزيزة", en: "My Mother", val: "mother" },
        { ar: "صديقة مقربة", en: "A Close Friend", val: "friend" },
        { ar: "نفسي (تدليل الذات)", en: "Myself (Self-Care)", val: "self" }
      ]
    },
    {
      id: 1,
      arQuestion: "ما المناسبة؟",
      enQuestion: "What is the occasion?",
      key: "occasion",
      options: [
        { ar: "يوم ميلاد سعيد", en: "Birthday Celebration", val: "birthday" },
        { ar: "ذكرى سنوية خاصة", en: "Special Anniversary", val: "anniversary" },
        { ar: "لحظة امتنان وتقدير", en: "Just to Say Thank You", val: "gratitude" },
        { ar: "استرخاء بدون مناسبة", en: "No Occasion Needed", val: "just-because" }
      ]
    },
    {
      id: 2,
      arQuestion: "ما الشعور الذي تريد إهداءه؟",
      enQuestion: "What feeling do you wish to bestow?",
      key: "feeling",
      options: [
        { ar: "الهدوء والسكينة العميقة", en: "Deep Serenity & Rest", val: "peace" },
        { ar: "تجديد النشاط والشباب", en: "Vitality & Rejuvenation", val: "energy" },
        { ar: "الدلال المطلق والجمال", en: "Pure Luxury & Beauty", val: "luxury" }
      ]
    }
  ];

  const handleSelect = (key: string, value: string) => {
    setSelections({ ...selections, [key]: value });
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setStep(3); // Show recommendation card
    }
  };

  // Luxury gift packages mapping based on feelings
  const recommendations = {
    peace: {
      ar: "باقة السكينة المتكاملة (جلسة مساج ٩٠ دقيقة مع مساج الأقدام بالأحجار الساخنة) — ٤٢٠ ر.س",
      en: "The Serenity Ritual (90-min Full Massage paired with Hot Stone Reflexology) — 420 SAR"
    },
    energy: {
      ar: "باقة الحيوية والترميم (جلسة ديتوكس فروة الرأس المتخصصة مع الحمام المغربي الملكي) — ٥٥٠ ر.س",
      en: "The Rejuvenation Ritual (Scalp Detox Therapy paired with Royal Moroccan Bath) — 550 SAR"
    },
    luxury: {
      ar: "باقة الدلال الملكي (جلسة مساج ساعتين مع تنظيف البشرة بالأجهزة المتطورة) — ٧٥٠ ر.س",
      en: "The Royal Indulgence (120-min Deep Massage paired with Premium Facial Cleansing) — 750 SAR"
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Constrain rotation to max 8 degrees
    const rX = -(mouseY / (height / 2)) * 8;
    const rY = (mouseX / (width / 2)) * 8;

    setRotate({ x: rX, y: rY });

    // Reflection coordinates (0-100%)
    const gX = ((e.clientX - rect.left) / width) * 100;
    const gY = ((e.clientY - rect.top) / height) * 100;
    setGlossPos({ x: gX, y: gY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlossPos({ x: 50, y: 50 });
  };

  const currentStep = steps[step];

  return (
    <section
      id="gifting"
      className="relative w-full min-h-screen py-24 bg-[#0F0D0B] text-[#FAF7F2] flex flex-col justify-between overflow-hidden"
    >
      {/* Dynamic light reflections behind card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D6B07A]/5 rounded-full blur-[180px] pointer-events-none" />

      {/* Narrative Section Header */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full text-center">
        <span
          className="text-xs uppercase tracking-[0.2em] text-[#D6B07A] block mb-2"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "الهدايا الاستثنائية" : "Luxury Gifting"}
        </span>
        <h2
          className="text-3xl md:text-5xl font-extralight tracking-wide leading-tight"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {lang === "ar" ? (
            <>
              لا تهدِ شيئًا... <br />
              <span className="text-[#D6B07A] font-light">أهدِ شعورًا.</span>
            </>
          ) : (
            <>
              Do not give a thing... <br />
              <span className="text-[#D6B07A] font-light">Give a feeling.</span>
            </>
          )}
        </h2>
      </div>

      {/* Main Interactive Grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-16 items-center flex-grow py-16">
        
        {/* Left: 3D Perspective Card (5 cols) */}
        <div className="col-span-1 md:col-span-5 flex justify-center items-center card-container-3d">
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="card-3d w-72 h-[420px] md:w-80 md:h-[460px] bg-gradient-to-br from-[#231E19] to-[#0F0D0B] border border-[#D6B07A]/30 rounded-3xl p-8 relative flex flex-col justify-between shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing"
            style={{
              transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
              boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.7)",
            }}
          >
            {/* Moving glossy reflection element */}
            <div
              className="absolute inset-0 pointer-events-none opacity-30 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 200px at ${glossPos.x}% ${glossPos.y}%, rgba(214, 176, 122, 0.4), transparent 80%)`,
              }}
            />

            {/* Brand Signature */}
            <div className="flex justify-between items-start">
              <svg viewBox="0 0 100 40" className="w-16 h-8 text-[#D6B07A] fill-current">
                <path d="M50,3 C65,3 77,10 85,18 C77,10 65,3 50,3 Z" className="fill-none stroke-[#D6B07A] stroke-[2]" />
                <text x="50%" y="80%" textAnchor="middle" className="text-[7px] font-light tracking-[0.2em] font-serif fill-current text-[#D6B07A]">LOYALTY</text>
              </svg>
              <span className="text-[10px] tracking-widest text-[#D6B07A]/60 uppercase">Gift Certificate</span>
            </div>

            {/* Middle: Custom feeling details */}
            <div className="text-center">
              <p className="text-xs uppercase tracking-widest text-[#D6B07A]/50 mb-1">
                {lang === "ar" ? "الشعور المُهدى" : "The Gifted Feeling"}
              </p>
              <h4
                className="text-2xl md:text-3xl font-light text-[#FAF7F2] tracking-wide"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
              >
                {selections.feeling ? (
                  lang === "ar"
                    ? steps[2].options.find(o => o.val === selections.feeling)?.ar
                    : steps[2].options.find(o => o.val === selections.feeling)?.en
                ) : (
                  lang === "ar" ? "هدية للاسترخاء" : "A Ritual of Rest"
                )}
              </h4>
            </div>

            {/* Bottom Details */}
            <div className="flex justify-between items-end border-t border-[#D6B07A]/20 pt-6">
              <div>
                <p className="text-[8px] uppercase tracking-widest text-[#FAF7F2]/40">For</p>
                <p className="text-xs text-[#FAF7F2] font-light mt-0.5">
                  {selections.recipient ? (
                    lang === "ar"
                      ? steps[0].options.find(o => o.val === selections.recipient)?.ar
                      : steps[0].options.find(o => o.val === selections.recipient)?.en
                  ) : (
                    "..."
                  )}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[8px] uppercase tracking-widest text-[#FAF7F2]/40">Occasion</p>
                <p className="text-xs text-[#FAF7F2] font-light mt-0.5">
                  {selections.occasion ? (
                    lang === "ar"
                      ? steps[1].options.find(o => o.val === selections.occasion)?.ar
                      : steps[1].options.find(o => o.val === selections.occasion)?.en
                  ) : (
                    "..."
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Guided Gifting Flow Questionnaire (7 cols) */}
        <div className="col-span-1 md:col-span-7 flex flex-col justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            {step < 3 ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex flex-col"
                style={{ textAlign: lang === "ar" ? "right" : "left" }}
              >
                <span className="text-[#D6B07A] text-xs uppercase tracking-widest mb-2 font-mono">
                  Step 0{step + 1} / 03
                </span>
                
                <h3
                  className="text-2xl md:text-4xl font-light mb-8 text-[#FAF7F2]"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
                >
                  {lang === "ar" ? currentStep.arQuestion : currentStep.enQuestion}
                </h3>

                {/* Option grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentStep.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelect(currentStep.key, opt.val)}
                      className="px-6 py-4 rounded-2xl border border-[#FAF7F2]/10 bg-[#FAF7F2]/5 hover:border-[#D6B07A]/50 hover:bg-[#D6B07A]/10 text-sm font-light text-center transition-all duration-300 focus:outline-none"
                      style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                    >
                      {lang === "ar" ? opt.ar : opt.en}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="gift-rec"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex flex-col items-center md:items-start"
                style={{ textAlign: lang === "ar" ? "right" : "left" }}
              >
                <span className="text-[#D6B07A] text-xs uppercase tracking-widest mb-2">
                  {lang === "ar" ? "هدية مقترحة بناءً على خياراتك" : "Recommended Gift Ritual"}
                </span>

                <h3
                  className="text-2xl md:text-4xl font-light mb-4 text-[#FAF7F2]"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
                >
                  {lang === "ar" ? "باقة الشعور الاستثنائي" : "The Bestowed Feeling Package"}
                </h3>

                <p
                  className="text-sm md:text-lg font-light text-[#E6DFD5]/80 leading-relaxed mb-8 max-w-xl"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                >
                  {selections.feeling === "peace"
                    ? (lang === "ar" ? recommendations.peace.ar : recommendations.peace.en)
                    : selections.feeling === "energy"
                    ? (lang === "ar" ? recommendations.energy.ar : recommendations.energy.en)
                    : (lang === "ar" ? recommendations.luxury.ar : recommendations.luxury.en)}
                </p>

                <div className="flex gap-4 flex-col sm:flex-row w-full justify-center md:justify-start">
                  <a
                    href="#booking"
                    className="px-10 py-3.5 rounded-full bg-[#D6B07A] text-[#231E19] text-xs uppercase tracking-widest hover:bg-[#FAF7F2] transition-all duration-500 shadow-xl shadow-[#D6B07A]/10 font-semibold text-center"
                    style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                  >
                    {lang === "ar" ? "أهدِ الشعور الآن" : "Purchase Gift Card"}
                  </a>
                  <button
                    onClick={() => {
                      setStep(0);
                      setSelections({ recipient: "", occasion: "", feeling: "" });
                    }}
                    className="px-8 py-3 rounded-full border border-[#FAF7F2]/20 text-[#FAF7F2] text-xs uppercase tracking-widest hover:bg-[#FAF7F2]/10 transition-all duration-500"
                    style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                  >
                    {lang === "ar" ? "إعادة التخصيص" : "Personalize Again"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      <div className="w-full text-center text-xs opacity-40 font-light max-w-xs mx-auto">
        {lang === "ar" ? "حرك الماوس لتستشعر تفاصيل وضوء بطاقة الهدية." : "Move cursor to interact with light reflections on the card."}
      </div>
    </section>
  );
}
