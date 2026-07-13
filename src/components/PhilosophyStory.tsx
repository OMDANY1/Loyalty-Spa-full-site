"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/contexts/AppContext";

export default function PhilosophyStory() {
  const { lang } = useApp();
  const sectionRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLParagraphElement>(null);
  const text2Ref = useRef<HTMLParagraphElement>(null);
  const imgContainerRef = useRef<HTMLDivElement>(null);
  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=150%",
        scrub: 1.0,
        pin: true,
        pinSpacing: true,
      }
    });

    // Phase 1: Text 1 is visible, Text 2 is hidden. Images drift slightly.
    tl.to(text1Ref.current, {
      opacity: 0,
      y: -30,
      ease: "power2.inOut",
      duration: 1.0
    }, 0);

    // Parallax effect on the two split editorial images
    tl.to(img1Ref.current, {
      y: "-15vh",
      rotate: -2,
      ease: "power1.inOut",
      duration: 1.5
    }, 0);

    tl.to(img2Ref.current, {
      y: "10vh",
      rotate: 3,
      ease: "power1.inOut",
      duration: 1.5
    }, 0);

    // Phase 2: Reveal Text 2
    tl.fromTo(text2Ref.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, ease: "power2.out", duration: 1.2 },
      "-=0.6"
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative w-full h-screen overflow-hidden bg-[#FAF7F2] flex items-center"
    >
      {/* Dynamic asymmetric split layout */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full">
        
        {/* Left Side: Editorial Storytelling Text (taking 6 cols) */}
        <div className="col-span-1 md:col-span-7 flex flex-col justify-center h-full relative z-10">
          <div className="h-64 flex items-center relative">
            {/* Quote 1 */}
            <p
              ref={text1Ref}
              className="absolute text-3xl md:text-6xl font-extralight text-[#3E352B] leading-tight"
              style={{
                fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
              }}
            >
              {lang === "ar" ? (
                <>
                  لسنا مكانًا <br />
                  <span className="text-[#D6B07A] font-light">للراحة فقط.</span>
                </>
              ) : (
                <>
                  We are not <br />
                  <span className="text-[#D6B07A] font-light">just a space for rest.</span>
                </>
              )}
            </p>

            {/* Quote 2 */}
            <p
              ref={text2Ref}
              className="absolute text-3xl md:text-6xl font-extralight text-[#3E352B] leading-tight opacity-0"
              style={{
                fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)",
              }}
            >
              {lang === "ar" ? (
                <>
                  نحن مساحة <br />
                  <span className="text-[#D6B07A] font-light">للعودة إلى نفسك.</span>
                </>
              ) : (
                <>
                  We are a sanctuary <br />
                  <span className="text-[#D6B07A] font-light">to return to yourself.</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Right Side: Split Layered Editorial Images (taking 5 cols) */}
        <div
          ref={imgContainerRef}
          className="col-span-1 md:col-span-5 h-[70vh] flex items-center justify-center relative mt-12 md:mt-0"
        >
          {/* Image 1: Water reflection (asymmetrical offset left) */}
          <div
            ref={img1Ref}
            className="absolute left-[-5vw] top-[15vh] w-[200px] md:w-[280px] h-[300px] md:h-[400px] bg-cover bg-center rounded-2xl shadow-2xl transition-transform will-change-transform z-10 border border-[#FAF7F2]/10"
            style={{
              backgroundImage: "url('/philosophy_water.png')",
            }}
          />

          {/* Image 2: Linen Fabric close-up (offset right-top) */}
          <div
            ref={img2Ref}
            className="absolute right-0 top-[5vh] w-[180px] md:w-[240px] h-[250px] md:h-[350px] bg-cover bg-center rounded-2xl shadow-xl transition-transform will-change-transform z-0 border border-[#FAF7F2]/10"
            style={{
              backgroundImage: "url('/philosophy_fabric.png')",
            }}
          />
        </div>
      </div>
    </section>
  );
}
