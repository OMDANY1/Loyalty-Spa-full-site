"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/contexts/AppContext";

interface Story {
  arQuote: string;
  enQuote: string;
  arAuthor: string;
  enAuthor: string;
}

interface IntimateStoriesProps {
  onOpenBooking: () => void;
}

export default function IntimateStories({ onOpenBooking }: IntimateStoriesProps) {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const storyWrapperRef = useRef<HTMLDivElement>(null);
  const finalRitualRef = useRef<HTMLDivElement>(null);
  
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  const [activeStory, setActiveStory] = useState(0);

  const stories: Story[] = [
    {
      arQuote: "دخلت وأنا أحمل أسبوعًا كاملًا من الضغط... خرجت وكأنني بدأت من جديد.",
      enQuote: "I entered carrying a whole week of stress... and left feeling entirely reborn.",
      arAuthor: "سارة أحمد",
      enAuthor: "Sarah Ahmed"
    },
    {
      arQuote: "أفضل سبا زرتُه في المملكة. الطاقم محترف جداً والأجواء هادئة وأنيقة لأبعد الحدود.",
      enQuote: "The absolute best spa in the Kingdom. The staff is highly professional, and the sanctuary feels transcendent.",
      arAuthor: "نورة محمد",
      enAuthor: "Nora Mohamed"
    },
    {
      arQuote: "لقد كانت تجربة استثنائية بكل المقاييس. الهدوء والاحترافية لا يعلى عليهما.",
      enQuote: "An exceptional experience by every measure. The silence and craftsmanship are unmatched.",
      arAuthor: "فاطمة الزهراني",
      enAuthor: "Fatima Al-Zahrani"
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Continuous scroll timeline pinning this final scene
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=200%",
        scrub: 1.0,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          // Cycle stories based on scroll progress in the first half
          const progress = self.progress;
          if (progress < 0.2) {
            setActiveStory(0);
          } else if (progress >= 0.2 && progress < 0.4) {
            setActiveStory(1);
          } else if (progress >= 0.4 && progress < 0.6) {
            setActiveStory(2);
          }
        }
      }
    });

    // 1. Stories fade out
    tl.to(storyWrapperRef.current, {
      opacity: 0,
      y: -50,
      scale: 0.95,
      ease: "power2.inOut",
      duration: 1.2
    }, 1.2);

    // 2. Final ritual panel emerges
    tl.to(finalRitualRef.current, {
      opacity: 1,
      ease: "power2.out",
      duration: 1.2
    }, 1.5);

    // 3. Question reveals
    tl.fromTo(text1Ref.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, ease: "power2.out", duration: 1.0 },
      1.8
    );

    // 4. "Perhaps it is time" reveals
    tl.fromTo(text2Ref.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, ease: "power2.out", duration: 0.8 },
      2.3
    );

    // 5. Final CTA fades in
    tl.fromTo(ctaRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, ease: "power2.out", duration: 0.8 },
      2.6
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="stories"
      className="relative w-full h-screen overflow-hidden bg-[#0A0908] text-[#FAF7F2] flex items-center justify-center"
    >
      {/* Gentle water ripple ambient effect in the background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#D6B07A]/30 via-transparent to-transparent" />
      <div className="absolute bottom-[-10vw] left-[-10vw] w-[50vw] h-[50vw] bg-[#D6B07A]/5 rounded-full blur-[120px] pointer-events-none animate-ripple" />

      {/* ────────────────────────────────────────────────────────
          PART 1: Client Stories (cycles through scroll)
          ──────────────────────────────────────────────────────── */}
      <div
        ref={storyWrapperRef}
        className="w-full max-w-4xl px-6 md:px-12 text-center flex flex-col items-center justify-center z-10"
      >
        <span
          className="text-xs uppercase tracking-[0.2em] text-[#D6B07A]/60 block mb-6 font-mono"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "قصص عملائنا" : "Sanctuary Stories"}
        </span>

        {/* Dynamic active story renderer */}
        <div className="min-h-[160px] flex items-center justify-center">
          <p
            className="text-2xl md:text-4xl font-extralight text-[#E6DFD5] leading-relaxed transition-all duration-[800ms] ease-in-out"
            style={{
              fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
              fontStyle: lang === "ar" ? "normal" : "italic"
            }}
          >
            “{lang === "ar" ? stories[activeStory].arQuote : stories[activeStory].enQuote}”
          </p>
        </div>

        <p
          className="mt-6 text-xs uppercase tracking-widest text-[#D6B07A] transition-all duration-[800ms]"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          — {lang === "ar" ? stories[activeStory].arAuthor : stories[activeStory].enAuthor}
        </p>
      </div>

      {/* ────────────────────────────────────────────────────────
          PART 2: Final Ritual (emerges to conclude the website journey)
          ──────────────────────────────────────────────────────── */}
      <div
        ref={finalRitualRef}
        className="absolute inset-0 w-full h-full bg-[#070605] opacity-0 z-20 flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Soft water reflection ambient background light */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-gradient-to-t from-transparent via-[#D6B07A]/10 to-transparent" />

        <h3
          ref={text1Ref}
          className="text-3xl md:text-6xl font-extralight text-[#FAF7F2] leading-snug mb-6 max-w-3xl"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {lang === "ar"
            ? "متى كانت آخر مرة منحتِ نفسك وقتًا؟"
            : "When was the last time you gave yourself time?"}
        </h3>

        <p
          ref={text2Ref}
          className="text-lg md:text-2xl font-light text-[#D6B07A] mb-12 italic tracking-wide"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
        >
          {lang === "ar" ? "ربما حان الوقت." : "Perhaps, it is time."}
        </p>

        {/* Final Interactive Booking CTA — Restrained Editorial Text link */}
        <button
          ref={ctaRef}
          onClick={onOpenBooking}
          className="text-sm tracking-[0.25em] uppercase text-[#D6B07A] border-b border-[#D6B07A]/30 pb-2 hover:border-[#FAF7F2] hover:text-[#FAF7F2] transition-all duration-700 cursor-pointer focus:outline-none"
          style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans-latin)" }}
        >
          {lang === "ar" ? "ابدأ رحلتك" : "Begin your journey"}
        </button>
      </div>

    </section>
  );
}
