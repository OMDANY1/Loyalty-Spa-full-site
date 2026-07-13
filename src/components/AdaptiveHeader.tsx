"use client";
import { useState, useEffect } from "react";
import { useApp } from "@/contexts/AppContext";
import { Menu, X, Globe, Moon, Sun } from "lucide-react";
import Image from "next/image";

interface AdaptiveHeaderProps {
  onOpenBooking: () => void;
}

export default function AdaptiveHeader({ onOpenBooking }: AdaptiveHeaderProps) {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [headerTheme, setHeaderTheme] = useState<"light" | "dark" | "sand">("dark");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      // Simple viewport-based theme detection for continuous scene visual flow
      const height = window.innerHeight;
      if (scrollY < height) {
        // Hero scene is dark
        setHeaderTheme("dark");
      } else if (scrollY >= height && scrollY < height * 2) {
        // Noise to calm transition scene: warms up to clay/sand
        setHeaderTheme("sand");
      } else if (scrollY >= height * 2 && scrollY < height * 4) {
        // State Explorer & Signature Rituals: sand
        setHeaderTheme("sand");
      } else if (scrollY >= height * 4 && scrollY < height * 7) {
        // Philosophy & Space: sand or light
        setHeaderTheme("light");
      } else {
        // Loyalty & Final Ritual: dark
        setHeaderTheme("dark");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = {
    ar: [
      { label: "الرئيسية", href: "#hero" },
      { label: "تجاربنا", href: "#state-explorer" },
      { label: "الخدمات", href: "#rituals" },
      { label: "المتجر", href: "#gifting" }, // Shop integrates into Gifting/Cart simulation
      { label: "الهدايا", href: "#gifting" },
      { label: "برنامج الولاء", href: "#loyalty" },
      { label: "قصتنا", href: "#philosophy" },
    ],
    en: [
      { label: "Home", href: "#hero" },
      { label: "Our Experiences", href: "#state-explorer" },
      { label: "Services", href: "#rituals" },
      { label: "Shop", href: "#gifting" },
      { label: "Gifts", href: "#gifting" },
      { label: "Loyalty Program", href: "#loyalty" },
      { label: "Our Story", href: "#philosophy" },
    ]
  };

  const currentMenuItems = menuItems[lang] || menuItems.ar;

  const textColors = {
    dark: "text-[#FAF7F2] hover:text-[#D6B07A]",
    light: "text-[#231E19] hover:text-[#A57E44]",
    sand: "text-[#3E352B] hover:text-[#D6B07A]",
  };

  const bgClasses = {
    dark: "bg-[#0F0D0B]/70 border-[#FAF7F2]/10",
    light: "bg-[#FAF7F2]/75 border-[#231E19]/10",
    sand: "bg-[#EBE5DB]/75 border-[#C0B29F]/20",
  };

  const activeHeaderTheme = isScrolled ? headerTheme : "dark";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-700 ease-in-out border-b ${
          isScrolled
            ? `${bgClasses[activeHeaderTheme]} py-3 backdrop-blur-xl shadow-lg`
            : "bg-transparent py-5 border-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Menu button */}
          <button
            onClick={() => setIsOpen(true)}
            className={`p-2 transition-colors duration-300 rounded-full focus:outline-none ${textColors[activeHeaderTheme]}`}
            aria-label="Toggle Menu"
          >
            <Menu className="w-6 h-6 stroke-[1.25]" />
          </button>

          {/* Logo element */}
          <div className="flex-1 flex justify-center">
            <a href="#hero" className="relative block h-10 w-24 md:w-32 transition-transform duration-500 hover:scale-105">
              {/* Gold luxury logo symbol */}
              <svg viewBox="0 0 200 80" className="w-full h-full fill-current text-[#D6B07A]">
                <path d="M100,5 C130,5 155,20 170,35 C185,20 210,5 240,5 C280,5 310,35 310,75 C310,115 280,145 240,145 C210,145 185,130 170,115 C155,130 130,145 100,145 C60,145 30,115 30,75 C30,35 60,5 100,5 Z" className="fill-none stroke-[#D6B07A] stroke-[4]" transform="scale(0.5) translate(60, 10)" />
                <text x="50%" y="85%" textAnchor="middle" className="text-[14px] font-light tracking-[0.3em] font-serif fill-current text-[#D6B07A]">LOYALTY SPA</text>
              </svg>
            </a>
          </div>

          {/* CTA & Language Toggles */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 transition-colors rounded-full focus:outline-none hidden sm:block ${textColors[activeHeaderTheme]}`}
            >
              {theme === "dark" ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            {/* Language Switch */}
            <button
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className={`flex items-center gap-1 text-sm font-light px-3 py-1.5 rounded-full border transition-all duration-500 ${
                activeHeaderTheme === "dark"
                  ? "border-[#FAF7F2]/20 hover:bg-[#FAF7F2]/10"
                  : activeHeaderTheme === "light"
                  ? "border-[#231E19]/20 hover:bg-[#231E19]/10"
                  : "border-[#C0B29F]/30 hover:bg-[#C0B29F]/20"
              } ${textColors[activeHeaderTheme]}`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "English" : "العربية"}</span>
            </button>

            {/* Immersive CTA */}
            <button
              onClick={onOpenBooking}
              className={`hidden md:inline-flex items-center justify-center text-xs tracking-wider uppercase font-semibold px-6 py-2.5 rounded-full transition-all duration-700 ease-in-out ${
                activeHeaderTheme === "dark"
                  ? "bg-[#D6B07A] text-[#231E19] hover:bg-[#FAF7F2] hover:shadow-lg hover:shadow-[#D6B07A]/20"
                  : "bg-[#231E19] text-[#FAF7F2] hover:bg-[#D6B07A] hover:text-[#231E19]"
              }`}
            >
              {lang === "ar" ? "احجز تجربتك" : "Book Experience"}
            </button>
          </div>
        </div>
      </header>

      {/* Elegant Full-screen Navigation Overlay */}
      <div
        className={`fixed inset-0 z-[1000] bg-[#0F0D0B] flex flex-col justify-between transition-all duration-1000 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        {/* Close Button */}
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-5 flex justify-between items-center">
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-[#FAF7F2] hover:text-[#D6B07A] transition-colors focus:outline-none"
          >
            <X className="w-7 h-7 stroke-[1.25]" />
          </button>
          
          {/* Logo on menu */}
          <div className="relative h-10 w-24 md:w-32">
            <svg viewBox="0 0 200 80" className="w-full h-full fill-current text-[#D6B07A]">
              <path d="M100,5 C130,5 155,20 170,35 C185,20 210,5 240,5 C280,5 310,35 310,75 C310,115 280,145 240,145 C210,145 185,130 170,115 C155,130 130,145 100,145 C60,145 30,115 30,75 C30,35 60,5 100,5 Z" className="fill-none stroke-[#D6B07A] stroke-[4]" transform="scale(0.5) translate(60, 10)" />
              <text x="50%" y="85%" textAnchor="middle" className="text-[14px] font-light tracking-[0.3em] font-serif fill-current text-[#D6B07A]">LOYALTY SPA</text>
            </svg>
          </div>

          <div className="w-10"></div> {/* Spacer */}
        </div>

        {/* Menu Navigation Links */}
        <nav className="flex flex-col items-center justify-center gap-6 md:gap-8 flex-grow">
          {currentMenuItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="group relative block overflow-hidden text-2xl md:text-5xl font-light text-[#FAF7F2] hover:text-[#D6B07A] transition-colors duration-500"
              style={{ fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-latin)" }}
            >
              {/* Subtle slide-up effect */}
              <span className="block transition-transform duration-700 ease-out group-hover:-translate-y-full">
                {item.label}
              </span>
              <span className="absolute top-0 left-0 right-0 block transition-transform duration-700 ease-out translate-y-full group-hover:translate-y-0 text-[#D6B07A] italic">
                {item.label}
              </span>
            </a>
          ))}

          {/* Booking CTA inside Overlay menu */}
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenBooking();
            }}
            className="mt-6 md:mt-8 px-10 py-3.5 bg-[#D6B07A] text-[#231E19] hover:bg-[#FAF7F2] rounded-full transition-all duration-700 font-semibold tracking-wider text-sm shadow-xl shadow-[#D6B07A]/15"
          >
            {lang === "ar" ? "احجز تجربتك الآن" : "Book Your Experience Now"}
          </button>
        </nav>

        {/* Footer inside menu */}
        <div className="py-8 text-center border-t border-[#FAF7F2]/10 text-[#FAF7F2]/40 text-xs">
          <p>{lang === "ar" ? "واحة من الهدوء والرفاهية" : "A Sanctuary of Quietude & Wellness"}</p>
        </div>
      </div>
    </>
  );
}
