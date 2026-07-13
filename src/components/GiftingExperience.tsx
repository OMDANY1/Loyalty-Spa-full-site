"use client";
import { useState, useRef } from "react";
import { useApp } from "@/contexts/AppContext";
import { Sparkles } from "lucide-react";

export default function GiftingExperience() {
  const { lang } = useApp();
  const cardRef = useRef<HTMLDivElement>(null);
  
  const [recipient, setRecipient] = useState("");
  const [occasion, setOccasion] = useState("peace");
  const [message, setMessage] = useState("");

  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glossPos, setGlossPos] = useState({ x: 50, y: 50 });

  const occasions = [
    { id: "peace", labelAr: "الهدوء والسكينة", labelEn: "Deep Serenity", bg: "from-[#231E19] to-[#0F0D0B] border-[#D6B07A]/30" },
    { id: "energy", labelAr: "تجديد النشاط والترميم", labelEn: "Vitality & Repair", bg: "from-[#3F4234] to-[#1A1C14] border-[#E8D4B5]/40" },
    { id: "luxury", labelAr: "الدلال الفاخر المطلق", labelEn: "Pure Indulgence", bg: "from-[#C4B9A7] to-[#2A241F] border-[#A57E44]/40" }
  ];

  const activeOccasion = occasions.find(o => o.id === occasion) || occasions[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Restrained luxury inertia rotation (max 6 degrees)
    const rX = -(mouseY / (height / 2)) * 6;
    const rY = (mouseX / (width / 2)) * 6;

    setRotate({ x: rX, y: rY });

    const gX = ((e.clientX - rect.left) / width) * 100;
    const gY = ((e.clientY - rect.top) / height) * 100;
    setGlossPos({ x: gX, y: gY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlossPos({ x: 50, y: 50 });
  };

  return (
    <section
      id="gifting"
      className="relative w-full min-h-screen py-24 bg-[#0F0D0B] text-[#FAF7F2] flex flex-col justify-between overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D6B07A]/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Narrative Section Header */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full text-center">
        <span
          className="text-xs uppercase tracking-[0.25em] text-[#D6B07A] block mb-2 font-mono"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "الهدايا الفاخرة" : "Exquisite Gifting"}
        </span>
        <h2
          className="text-2xl md:text-5xl font-extralight tracking-wide leading-tight"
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

      {/* Main customizer grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-16 items-center flex-grow py-16">
        
        {/* Left: 3D perspective luxury card (5 cols) */}
        <div className="col-span-1 md:col-span-6 flex justify-center items-center card-container-3d">
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`card-3d w-72 h-[430px] md:w-85 md:h-[480px] bg-gradient-to-br ${activeOccasion.bg} border rounded-3xl p-8 relative flex flex-col justify-between shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing transition-colors duration-1000`}
            style={{
              transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
              boxShadow: "0 30px 70px -15px rgba(0, 0, 0, 0.8)",
            }}
          >
            {/* Shimmer light follow */}
            <div
              className="absolute inset-0 pointer-events-none opacity-25 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 220px at ${glossPos.x}% ${glossPos.y}%, rgba(214, 176, 122, 0.45), transparent 80%)`,
              }}
            />

            {/* Header branding */}
            <div className="flex justify-between items-start">
              <svg viewBox="0 0 100 40" className="w-16 h-8 text-[#D6B07A] fill-current">
                <path d="M50,3 C65,3 77,10 85,18 C77,10 65,3 50,3 Z" className="fill-none stroke-[#D6B07A] stroke-[2]" />
                <text x="50%" y="80%" textAnchor="middle" className="text-[7px] font-light tracking-[0.2em] font-serif fill-current text-[#D6B07A]">LOYALTY</text>
              </svg>
              <span className="text-[9px] tracking-widest text-[#D6B07A]/60 uppercase font-mono">Gift Certificate</span>
            </div>

            {/* Middle: Custom engraved feeling and message */}
            <div className="text-center">
              <p className="text-[9px] uppercase tracking-widest text-[#D6B07A]/40 mb-2">
                {lang === "ar" ? "طقس العافية المهدى" : "The Bestowed Feeling"}
              </p>
              <h4
                className="text-2xl font-light text-[#FAF7F2] tracking-wide mb-4"
                style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
              >
                {lang === "ar" ? activeOccasion.labelAr : activeOccasion.labelEn}
              </h4>
              
              {/* Embossed cursive message */}
              <p className="text-xs italic text-[#FAF7F2]/65 font-light card-emboss leading-relaxed min-h-[40px] px-4">
                {message ? `“ ${message} ”` : "..."}
              </p>
            </div>

            {/* Bottom details with engraved look */}
            <div className="flex justify-between items-end border-t border-[#D6B07A]/15 pt-6 font-mono text-[9px] text-[#FAF7F2]/40">
              <div className="text-left">
                <p className="uppercase tracking-widest">recipient</p>
                <p className="text-xs text-[#FAF7F2] font-serif italic mt-1 text-shadow card-emboss">
                  {recipient || "..."}
                </p>
              </div>
              <div className="text-right">
                <p className="uppercase tracking-widest">expiry</p>
                <p className="text-xs text-[#FAF7F2]/80 mt-1">
                  12 MONTHS
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial customizer inputs (6 cols) */}
        <div className="col-span-1 md:col-span-6 flex flex-col justify-center select-none">
          <div
            className="w-full flex flex-col"
            style={{ textAlign: lang === "ar" ? "right" : "left" }}
          >
            <span className="text-[#D6B07A] text-xs uppercase tracking-widest mb-3 font-mono block">
              {lang === "ar" ? "تخصيص النقش والهدية" : "Bespoke Customizer"}
            </span>

            {/* Form customizer input */}
            <div className="space-y-8 max-w-lg w-full">
              {/* Recipient Input */}
              <div className="flex flex-col gap-2 border-b border-[#FAF7F2]/10 pb-2">
                <label className="text-[10px] uppercase tracking-widest text-[#FAF7F2]/40 font-mono">
                  {lang === "ar" ? "اسم المهدى إليها" : "Recipient Name"}
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder={lang === "ar" ? "أدخلِ الاسم هنا..." : "Enter name..."}
                  className="bg-transparent text-lg md:text-xl font-light text-[#FAF7F2] border-none outline-none placeholder-[#FAF7F2]/25"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                />
              </div>

              {/* Occasion selector select */}
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-widest text-[#FAF7F2]/40 font-mono">
                  {lang === "ar" ? "الشعور أو المناسبة" : "Bestowed Vibe"}
                </label>
                <div className="flex flex-wrap gap-3">
                  {occasions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setOccasion(opt.id)}
                      className={`px-5 py-2.5 rounded-full border text-xs tracking-wider uppercase font-light transition-all duration-300 focus:outline-none ${
                        occasion === opt.id
                          ? "border-[#D6B07A] bg-[#D6B07A]/15 text-[#D6B07A]"
                          : "border-[#FAF7F2]/10 bg-[#FAF7F2]/5 text-[#FAF7F2]/50 hover:border-[#FAF7F2]/30"
                      }`}
                      style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                    >
                      {lang === "ar" ? opt.labelAr : opt.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="flex flex-col gap-2 border-b border-[#FAF7F2]/10 pb-2">
                <label className="text-[10px] uppercase tracking-widest text-[#FAF7F2]/40 font-mono">
                  {lang === "ar" ? "رسالة الإهداء (تُنقش على البطاقة)" : "Custom Engraving Message"}
                </label>
                <input
                  type="text"
                  maxLength={55}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={lang === "ar" ? "اكتب رسالة قصيرة..." : "Write a short message..."}
                  className="bg-transparent text-sm md:text-base font-light text-[#FAF7F2] border-none outline-none placeholder-[#FAF7F2]/25 italic"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                />
              </div>

              {/* Purchase action */}
              <div className="pt-6">
                <button
                  onClick={() => alert(lang === "ar" ? "تم تحضير الإهداء! سيتم نقله لسلة الدفع." : "Gift Personalization Completed!")}
                  className="px-10 py-4 bg-[#D6B07A] text-[#231E19] text-xs uppercase tracking-widest font-semibold hover:bg-[#FAF7F2] transition-all shadow-xl shadow-[#D6B07A]/15 rounded-full"
                  style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
                >
                  {lang === "ar" ? "شراء بطاقة الإهداء" : "Purchase Customized Card"}
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="w-full text-center text-xs opacity-35 font-light max-w-xs mx-auto">
        {lang === "ar" ? "حرك الماوس لتستشعر تفاصيل وضوء ونقش بطاقة الهدية." : "Move cursor to inspect light reflections and engravings."}
      </div>
    </section>
  );
}
