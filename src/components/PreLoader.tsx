"use client";
import { useEffect, useState } from "react";
import { useApp } from "@/contexts/AppContext";

interface PreLoaderProps {
  onComplete: () => void;
}

export default function PreLoader({ onComplete }: PreLoaderProps) {
  const { lang } = useApp();
  const [step, setStep] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Lock scrolling on mount to ensure smooth intro ritual
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Step 0 -> 1: Transition text after 2.8 seconds
    const timer1 = setTimeout(() => {
      setStep(1);
    }, 2800);

    // Step 1 -> 2: Begin fadeout after 5.6 seconds
    const timer2 = setTimeout(() => {
      setStep(2);
    }, 5600);

    // Completely remove loader and callback after 6.6 seconds
    const timer3 = setTimeout(() => {
      setIsDone(true);
      onComplete();
      
      // Restore scrolling after unmounting
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }, 6600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      
      // Safeguard cleanup: restore scrolling
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [onComplete]);

  if (isDone) return null;

  // Bilingual preloader strings
  const texts = {
    ar: [
      "خذ نفسًا.",
      "اترك العالم خلفك."
    ],
    en: [
      "Take a breath.",
      "Leave the world behind."
    ]
  };

  const currentText = texts[lang] || texts.ar;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0F0D0B] text-[#FAF7F2] transition-all duration-[1200ms] ease-in-out ${
        step === 2 ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
      }`}
    >
      {/* Immersive Breathing SVG Line */}
      <div className="relative w-64 h-32 flex items-center justify-center">
        <svg
          viewBox="0 0 200 100"
          className="w-full h-full text-[#D6B07A] overflow-visible"
        >
          <path
            d="M 10 50 Q 100 50, 190 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="animate-breath"
            style={{
              transformOrigin: "center",
            }}
          />
        </svg>
      </div>

      {/* Narrative Typography */}
      <div className="h-12 overflow-hidden flex flex-col items-center justify-center mt-6">
        <p
          className={`text-xl md:text-2xl font-light tracking-wide transition-all duration-1000 ease-in-out ${
            step === 0
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4"
          }`}
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {currentText[0]}
        </p>
        <p
          className={`absolute text-xl md:text-2xl font-light tracking-wide transition-all duration-1000 ease-in-out ${
            step === 1
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {currentText[1]}
        </p>
      </div>
    </div>
  );
}
