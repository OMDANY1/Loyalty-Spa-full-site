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
        { ar: "مُرهقة وجسدي متوتر", en: "Exhausted & physically tense", val: "tense", color: "from-[#2A241F] to-[#1A1815]" },
        { ar: "مشتتة وبحاجة للهدوء العقلي", en: "Overwhelmed & seeking quietude", val: "mind", color: "from-[#3F4234] to-[#1E2018]" },
        { ar: "طاقتي منخفضة وأحتاج للاستعادة", en: "Low on energy & needing rejuvenation", val: "energy", color: "from-[#C4B9A7] to-[#1F1E1B]" },
        { ar: "أستعد لمناسبة وأريد الدلال", en: "Preparing for a day & wanting pampering", val: "beauty", color: "from-[#D6B07A]/40 to-[#181512]" }
      ]
    },
    {
      id: 1,
      qAr: "ما التجربة التي تبحثين عنها؟",
      qEn: "What experience are you looking for?",
      key: "experience",
      options: [
        { ar: "جلسات تدليك بالزيوت الساخنة", en: "Deep oil-infused massage rituals", val: "massage" },
        { ar: "طقس الحمام المغربي والتطهير", en: "Moroccan Hammam & purification", val: "hammam" },
        { ar: "تنظيف وعناية متكاملة للبشرة", en: "Advanced facial skincare & masks", val: "facial" },
        { ar: "علاجات الشعر والترميم العميق", en: "Nourishing hair restoration treatments", val: "hair" }
      ]
    },
    {
      id: 2,
      qAr: "كم من الوقت تريدين أن تمنحي نفسك؟",
      qEn: "How much time do you want to give yourself?",
      key: "duration",
      options: [
        { ar: "٦٠ دقيقة (ساعة من الانفصال)", en: "60 minutes (A brief escape)", val: "60" },
        { ar: "٩٠ دقيقة (استشفاء متكامل)", en: "90 minutes (Deep restoration)", val: "90" },
        { ar: "١٢٠ دقيقة (جلسة ملكية ممتدة)", en: "120 minutes (The Royal indulgence)", val: "120" }
      ]
    },
    {
      id: 3,
      qAr: "اختر موعدك المفضل.",
      qEn: "Choose your preferred time.",
      key: "datetime",
      options: [] // Managed by customized date/time selectors
    }
  ];

  const handleOptionSelect = (key: string, value: string) => {
    setSelections({ ...selections, [key]: value });
    setStep(step + 1);
  };

  const handleDateTimeConfirm = (date: string, time: string) => {
    setSelections({ ...selections, date, time });
    setStep(4); // Show recommendation/confirmation
  };

  const currentStep = steps[step];

  // Logic to determine recommended service based on user selections
  const getRecommendation = () => {
    const { experience, duration } = selections;
    if (experience === "massage") {
      return {
        nameAr: `مساج مخصص (${duration === "120" ? "ساعتين" : duration === "90" ? "ساعة ونصف" : "ساعة"})`,
        nameEn: `Tailored Massage Therapy (${duration === "120" ? "120" : duration === "90" ? "90" : "60"} mins)`,
        descAr: "جلسة مصممة لإطلاق التوتر بزيوت حجرية وعطرية ساخنة.",
        descEn: "Bespoke stroke sequence utilizing warm volcanic stones and aromatic oils."
      };
    } else if (experience === "hammam") {
      return {
        nameAr: "حمام مغربي ملكي مع مساج مهدئ",
        nameEn: "Royal Moroccan Bath & Scalp Massage",
        descAr: "تقشير وتطهير كامل بالصابون البلدي مع قناع الطين المغربي.",
        descEn: "Traditional olive oil soap body scrub and intensive nourishing hair clay mask."
      };
    } else if (experience === "facial") {
      return {
        nameAr: "تنظيف البشرة الفاخر مع شد الوجه",
        nameEn: "Premium Facial Cleansing & Contouring",
        descAr: "تقنية سحب الدهون بالبخار والترطيب بالفيتامينات وحمض الهيالورونيك.",
        descEn: "A complete skin renewal session using modern vapor extraction and vitamins."
      };
    } else {
      return {
        nameAr: "ديتوكس فروة الرأس والترميم المكثف",
        nameEn: "Scalp Detox & Deep Restoration Treatment",
        descAr: "جلسة مخصصة لتنظيف مسام فروة الرأس وتغذية بصيلات الشعر بالأعشاب.",
        descEn: "An intensive nourishment session featuring raw Indian herbs and growth serums."
      };
    }
  };

  const recommendation = getRecommendation();

  // Environment background color gradient responding to selected feeling
  const selectedFeeling = selections.feeling;
  const activeBgGradient = selectedFeeling
    ? ((steps[0].options.find(o => o.val === selectedFeeling) as any)?.color || "from-[#0F0D0B] to-[#070605]")
    : "from-[#0F0D0B] to-[#070605]";

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0F0D0B]/90 backdrop-blur-xl flex items-center justify-center">
      {/* Outer wrapper responding to selection colors */}
      <div className={`absolute inset-0 bg-gradient-to-br ${activeBgGradient} opacity-90 transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)`} />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2.5 text-[#FAF7F2]/50 hover:text-[#D6B07A] transition-colors focus:outline-none z-30"
      >
        <X className="w-6 h-6 stroke-[1.5]" />
      </button>

      {/* Booking Consultation Box */}
      <div className="relative z-10 w-full max-w-4xl px-6 py-12 flex flex-col justify-between min-h-[500px]">
        
        <AnimatePresence mode="wait">
          {step < 3 ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col w-full text-center"
            >
              <span
                className="text-[#D6B07A] text-xs uppercase tracking-widest mb-3 font-mono block"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "استشارة العافية الرقمية" : "Digital Wellness Consultation"}
              </span>

              <h2
                className="text-2xl md:text-5xl font-extralight text-[#FAF7F2] mb-12 tracking-wide leading-snug"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
              >
                {lang === "ar" ? currentStep.qAr : currentStep.qEn}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto w-full">
                {currentStep.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(currentStep.key, opt.val)}
                    className="px-6 py-5 rounded-2xl border border-[#FAF7F2]/10 bg-[#FAF7F2]/5 hover:border-[#D6B07A]/50 hover:bg-[#D6B07A]/10 text-sm font-light text-center transition-all duration-300 focus:outline-none text-[#FAF7F2]"
                    style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                  >
                    {lang === "ar" ? opt.ar : opt.en}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : step === 3 ? (
            <motion.div
              key="datetime-step"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col w-full text-center items-center"
            >
              <h2
                className="text-2xl md:text-4xl font-extralight text-[#FAF7F2] mb-10"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
              >
                {lang === "ar" ? "اختر موعدك." : "Select Date & Time."}
              </h2>

              {/* Minimalist calendar grid */}
              <div className="flex gap-4 mb-8 overflow-x-auto pb-4 max-w-full">
                {["Today", "Tomorrow", "Wed, 15", "Thu, 16", "Fri, 17"].map((day, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelections({ ...selections, date: day })}
                    className={`px-5 py-4 rounded-xl border flex flex-col items-center justify-center gap-1 min-w-[90px] transition-all focus:outline-none ${
                      selections.date === day
                        ? "border-[#D6B07A] bg-[#D6B07A]/15 text-[#D6B07A]"
                        : "border-[#FAF7F2]/10 bg-[#FAF7F2]/5 text-[#FAF7F2]/60 hover:border-[#FAF7F2]/30"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs font-medium">{day}</span>
                  </button>
                ))}
              </div>

              {/* Time select bubble grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-w-md w-full mb-12">
                {["09:00 AM", "11:00 AM", "01:30 PM", "04:00 PM", "06:30 PM", "08:00 PM"].map((time, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelections({ ...selections, time })}
                    className={`py-3 rounded-lg border text-xs transition-all focus:outline-none ${
                      selections.time === time
                        ? "border-[#D6B07A] bg-[#D6B07A]/15 text-[#D6B07A]"
                        : "border-[#FAF7F2]/10 bg-[#FAF7F2]/5 text-[#FAF7F2]/60 hover:border-[#FAF7F2]/30"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>

              {/* Next Action Button */}
              <button
                disabled={!selections.date || !selections.time}
                onClick={() => handleDateTimeConfirm(selections.date, selections.time)}
                className="px-10 py-3.5 bg-[#D6B07A] text-[#231E19] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#FAF7F2] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "رؤية التوصية" : "Reveal Recommendation"}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="confirmation-step"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col w-full text-center items-center max-w-lg mx-auto"
            >
              <div className="w-16 h-16 bg-[#D6B07A]/10 rounded-full flex items-center justify-center text-[#D6B07A] mb-6">
                <Sparkles className="w-8 h-8" />
              </div>

              <span
                className="text-[#D6B07A] text-xs uppercase tracking-widest mb-2 font-mono"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? "التجربة المصممة لكِ" : "Your Curated Experience"}
              </span>

              <h2
                className="text-2xl md:text-4xl font-light text-[#FAF7F2] mb-3"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
              >
                {lang === "ar" ? recommendation.nameAr : recommendation.nameEn}
              </h2>

              <p
                className="text-xs md:text-sm font-light text-[#E6DFD5]/80 leading-relaxed mb-6"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
              >
                {lang === "ar" ? recommendation.descAr : recommendation.descEn}
              </p>

              <div className="flex flex-col gap-2.5 w-full bg-[#FAF7F2]/5 border border-[#FAF7F2]/10 rounded-2xl p-6 text-sm font-light mb-10 text-[#FAF7F2]">
                <div className="flex justify-between">
                  <span className="opacity-50">{lang === "ar" ? "الموعد المقترح:" : "Scheduled Date:"}</span>
                  <span className="font-medium text-[#D6B07A]">{selections.date}</span>
                </div>
                <div className="flex justify-between border-t border-[#FAF7F2]/10 pt-2.5">
                  <span className="opacity-50">{lang === "ar" ? "ساعة الحجز:" : "Scheduled Time:"}</span>
                  <span className="font-medium text-[#D6B07A]">{selections.time}</span>
                </div>
              </div>

              <div className="flex gap-4 w-full">
                <button
                  onClick={() => {
                    alert(lang === "ar" ? "تم تأكيد طلب الحجز بنجاح! سنقوم بالتواصل معكِ لتأكيد الموعد." : "Appointment Request Sent! We will contact you shortly to confirm.");
                    onClose();
                    setStep(0);
                    setSelections({ feeling: "", experience: "", duration: "", date: "", time: "" });
                  }}
                  className="flex-1 py-4 bg-[#D6B07A] text-[#231E19] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#FAF7F2] transition-colors"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                >
                  {lang === "ar" ? "تأكيد حجز الموعد" : "Confirm Booking Request"}
                </button>
                <button
                  onClick={() => {
                    setStep(0);
                    setSelections({ feeling: "", experience: "", duration: "", date: "", time: "" });
                  }}
                  className="px-6 py-4 rounded-full border border-[#FAF7F2]/20 text-[#FAF7F2]/70 hover:bg-[#FAF7F2]/10 text-xs uppercase tracking-widest transition-all"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                >
                  {lang === "ar" ? "البدء مجدداً" : "Restart"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
