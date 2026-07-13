"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Sparkles } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

interface BookingWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingWizard({ isOpen, onClose }: BookingWizardProps) {
  const { lang } = useApp();
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({
    feeling: "",
    experience: "",
    duration: "",
    date: "",
    time: ""
  });

  if (!isOpen) return null;

  const steps = [
    {
      id: 0,
      qAr: "كيف تشعرين اليوم؟",
      qEn: "How are you feeling today?",
      key: "feeling",
      options: [
        { ar: "جسدي متعب ومُرهق", en: "Exhausted & physically tense", val: "tense", color: "from-[#2A241F] to-[#0F0D0B]" },
        { ar: "تائهة وبحاجة للهدوء والتركيز", en: "Overwhelmed & seeking quietude", val: "mind", color: "from-[#3F4234] to-[#141611]" },
        { ar: "طاقتي منخفضة وبحاجة للتجديد", en: "Low on energy & needing rejuvenation", val: "energy", color: "from-[#C4B9A7] to-[#1A1815]" },
        { ar: "أستعد ليوم خاص وأريد أن أتدلل", en: "Preparing for a day & wanting pampering", val: "beauty", color: "from-[#D6B07A]/30 to-[#0F0D0B]" }
      ]
    },
    {
      id: 1,
      qAr: "ما التجربة التي تبحثين عنها؟",
      qEn: "What experience do you seek?",
      key: "experience",
      options: [
        { ar: "مساج علاجي مهدئ بالأحجار والزيوت", en: "Restorative deep tissue oil massage", val: "massage" },
        { ar: "حمام مغربي ملكي متكامل للتطهير", en: "Royal Moroccan steam hammam scrub", val: "hammam" },
        { ar: "عناية متقدمة للبشرة وترطيب للوجه", en: "Advanced pore extraction & face lift", val: "facial" },
        { ar: "ترميم عميق وباقة تغذية للشعر", en: "Intensive botanical hair repair therapy", val: "hair" }
      ]
    },
    {
      id: 2,
      qAr: "كم من الوقت تريدين إهداءه لنفسك؟",
      qEn: "How much time will you carve out?",
      key: "duration",
      options: [
        { ar: "٦٠ دقيقة — ساعة للهدوء", en: "60 minutes — A brief escape", val: "60" },
        { ar: "٩٠ دقيقة — استرخاء وتوازن", en: "90 minutes — Deep restoration", val: "90" },
        { ar: "١٢٠ دقيقة — دلال ملكي متكامل", en: "120 minutes — The Royal indulgence", val: "120" }
      ]
    }
  ];

  const handleOptionSelect = (key: string, value: string) => {
    setSelections({ ...selections, [key]: value });
    setStep(step + 1);
  };

  const handleDateTimeConfirm = (date: string, time: string) => {
    setSelections({ ...selections, date, time });
    setStep(4);
  };

  const getRecommendation = () => {
    const { experience, duration } = selections;
    if (experience === "massage") {
      return {
        nameAr: `مساج لويالتي المخصص (${duration === "120" ? "ساعتين" : duration === "90" ? "ساعة ونصف" : "ساعة"})`,
        nameEn: `Custom Loyalty Massage (${duration === "120" ? "120" : duration === "90" ? "90" : "60"} mins)`,
        descAr: "جلسة مصممة خصيصاً لإطلاق التوتر المتراكم في العضلات باستخدام الزيوت الدافئة.",
        descEn: "Bespoke stroke mapping with warm organic oils to melt structural muscle tension."
      };
    } else if (experience === "hammam") {
      return {
        nameAr: "حمام مغربي ملكي استثنائي",
        nameEn: "Royal Moroccan Hammam Purification",
        descAr: "طقس تطهير شرقي بالصابون الأسود وقناع الطين الأطلسي لتجديد خلايا البشرة.",
        descEn: "Traditional olive oil soap body scrub and intensive nourishing hair clay wrap."
      };
    } else if (experience === "facial") {
      return {
        nameAr: "تنظيف البشرة وعلاج النضارة المتقدم",
        nameEn: "Premium Facial Cleansing & Contouring",
        descAr: "تقنية تنظيف عميق للمسام بالبخار مع شد ليمفاوي للوجه وحمض الهيالورونيك.",
        descEn: "Integrated device therapy to peel, clean pores, extract impurities, and lift facial skin."
      };
    } else {
      return {
        nameAr: "ديتوكس فروة الرأس وجلسة الترميم",
        nameEn: "Scalp Detox & Deep Hair Repair",
        descAr: "تنظيف مسام الشعر وتغذيته بأمبولات الخلايا الجذعية المركزة والخلطات الطبيعية.",
        descEn: "A deep cleansing scalp detox followed by stem-cell hair length restoration."
      };
    }
  };

  const recommendation = getRecommendation();

  // Active environment background color gradient
  const activeBgGradient = selections.feeling
    ? ((steps[0].options.find(o => o.val === selections.feeling) as any)?.color || "from-[#0F0D0B] to-[#0A0908]")
    : "from-[#0F0D0B] to-[#0A0908]";

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0F0D0B] flex flex-col justify-between overflow-hidden">
      {/* Dynamic environment background transition */}
      <div className={`absolute inset-0 bg-gradient-to-br ${activeBgGradient} opacity-90 transition-all duration-[1500ms] ease-out`} />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 text-[#FAF7F2]/40 hover:text-[#D6B07A] transition-colors focus:outline-none z-40"
      >
        <X className="w-7 h-7 stroke-[1.25]" />
      </button>

      {/* Booking Container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex-grow flex flex-col justify-center py-20 h-full">
        
        <AnimatePresence mode="wait">
          {step < 3 ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col w-full text-center max-w-3xl mx-auto"
            >
              <span
                className="text-[#D6B07A] text-[10px] tracking-[0.35em] uppercase mb-4 font-mono block"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "استشارة العافية" : "Wellness Consultation"}
              </span>

              <h2
                className="text-3xl md:text-6xl font-extralight text-[#FAF7F2] mb-12 leading-tight"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
              >
                {lang === "ar" ? currentStep.qAr : currentStep.qEn}
              </h2>

              {/* Minimalist Typographic Choices — No buttons/pills */}
              <div className="flex flex-col gap-6 items-center">
                {currentStep.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(currentStep.key, opt.val)}
                    className="text-xl md:text-3xl font-light text-[#FAF7F2]/60 hover:text-[#D6B07A] transition-colors duration-500 cursor-pointer focus:outline-none"
                    style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
                  >
                    {lang === "ar" ? opt.ar : opt.en}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : step === 3 ? (
            <motion.div
              key="datetime-step"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col w-full text-center items-center max-w-2xl mx-auto"
            >
              <h2
                className="text-3xl md:text-5xl font-extralight text-[#FAF7F2] mb-12"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
              >
                {lang === "ar" ? "اختر موعدك المفضل." : "Select Date & Time."}
              </h2>

              {/* Calendar Grid */}
              <div className="flex gap-4 mb-8 overflow-x-auto pb-4 max-w-full">
                {["Today", "Tomorrow", "Wed, 15", "Thu, 16", "Fri, 17"].map((day, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelections({ ...selections, date: day })}
                    className={`px-5 py-4 rounded-xl border flex flex-col items-center justify-center gap-1 min-w-[95px] transition-all focus:outline-none ${
                      selections.date === day
                        ? "border-[#D6B07A] bg-[#D6B07A]/15 text-[#D6B07A]"
                        : "border-[#FAF7F2]/10 bg-[#FAF7F2]/5 text-[#FAF7F2]/50 hover:border-[#FAF7F2]/30"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs font-medium">{day}</span>
                  </button>
                ))}
              </div>

              {/* Time slots */}
              <div className="grid grid-cols-3 gap-3 w-full max-w-md mb-12">
                {["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "07:00 PM", "09:00 PM"].map((time, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelections({ ...selections, time })}
                    className={`py-3 rounded-lg border text-xs transition-all focus:outline-none ${
                      selections.time === time
                        ? "border-[#D6B07A] bg-[#D6B07A]/15 text-[#D6B07A]"
                        : "border-[#FAF7F2]/10 bg-[#FAF7F2]/5 text-[#FAF7F2]/50 hover:border-[#FAF7F2]/30"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>

              <button
                disabled={!selections.date || !selections.time}
                onClick={() => handleDateTimeConfirm(selections.date, selections.time)}
                className="px-10 py-3.5 bg-[#D6B07A] text-[#231E19] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#FAF7F2] transition-colors disabled:opacity-30 disabled:cursor-not-allowed shadow-xl shadow-[#D6B07A]/15"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "استعرض طقسك المقترح" : "Reveal Recommended Ritual"}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="confirmation-step"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col w-full text-center items-center max-w-xl mx-auto"
            >
              <div className="w-12 h-12 bg-[#D6B07A]/15 rounded-full flex items-center justify-center text-[#D6B07A] mb-8 animate-pulse">
                <Sparkles className="w-5 h-5" />
              </div>

              <span
                className="text-[#D6B07A] text-[10px] tracking-[0.3em] uppercase mb-3 block"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "الطقس المخصص لكِ" : "Your Curated Wellness Ritual"}
              </span>

              <h2
                className="text-3xl md:text-5xl font-light text-[#FAF7F2] mb-4"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
              >
                {lang === "ar" ? recommendation.nameAr : recommendation.nameEn}
              </h2>

              <p
                className="text-sm md:text-base font-light text-[#E6DFD5]/80 leading-relaxed mb-8"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? recommendation.descAr : recommendation.descEn}
              </p>

              <div className="flex flex-col gap-3 w-full bg-[#FAF7F2]/5 border border-[#FAF7F2]/10 rounded-2xl p-6 text-sm font-light mb-10 text-[#FAF7F2]">
                <div className="flex justify-between">
                  <span className="opacity-40">{lang === "ar" ? "الموعد المقترح:" : "Scheduled Date:"}</span>
                  <span className="font-medium text-[#D6B07A]">{selections.date}</span>
                </div>
                <div className="flex justify-between border-t border-[#FAF7F2]/10 pt-3">
                  <span className="opacity-40">{lang === "ar" ? "ساعة الحجز:" : "Scheduled Time:"}</span>
                  <span className="font-medium text-[#D6B07A]">{selections.time}</span>
                </div>
              </div>

              <div className="flex gap-4 w-full justify-center">
                <button
                  onClick={() => {
                    alert(lang === "ar" ? "تم إرسال طلب الحجز بنجاح! سنقوم بالتواصل معكِ لتأكيده." : "Appointment Request Sent! We will contact you shortly to confirm.");
                    onClose();
                    setStep(0);
                    setSelections({ feeling: "", experience: "", duration: "", date: "", time: "" });
                  }}
                  className="px-10 py-4 bg-[#D6B07A] text-[#231E19] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#FAF7F2] transition-all shadow-xl shadow-[#D6B07A]/20"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                >
                  {lang === "ar" ? "تأكيد الحجز والاستشفاء" : "Request Appointment"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
