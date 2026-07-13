"use client";
import { useState, useEffect } from "react";
import PreLoader from "@/components/PreLoader";
import SmoothScroll from "@/components/SmoothScroll";
import AdaptiveHeader from "@/components/AdaptiveHeader";
import Hero from "@/components/Hero";
import NoiseToCalm from "@/components/NoiseToCalm";
import StateExplorer from "@/components/StateExplorer";
import SignatureRitualsHorizontal from "@/components/SignatureRitualsHorizontal";
import PhilosophyStory from "@/components/PhilosophyStory";
import InteractiveSpace from "@/components/InteractiveSpace";
import LoyaltyJourney from "@/components/LoyaltyJourney";
import GiftingExperience from "@/components/GiftingExperience";
import IntimateStories from "@/components/IntimateStories";
import BookingWizard from "@/components/BookingWizard";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    // Top-level fail-safe timer (7.5 seconds max preloader duration)
    // Ensures the user is never trapped in loading state regardless of network delays or animation freezes
    const failSafeTimer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }, 7500);

    return () => clearTimeout(failSafeTimer);
  }, []);

  return (
    <>
      <PreLoader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <SmoothScroll>
          <main className="relative min-h-screen bg-[#FAF7F2] transition-colors duration-1000">
            {/* Organic texture grain layer */}
            <div className="fixed inset-0 w-screen h-screen bg-transparent noise-overlay opacity-[0.04] mix-blend-overlay pointer-events-none z-[998]" />

            {/* Navigation and Menu */}
            <AdaptiveHeader onOpenBooking={() => setIsBookingOpen(true)} />

            {/* Cinematic scene flow */}
            <div className="relative z-10">
              <Hero />
              <NoiseToCalm />
              <StateExplorer />
              <SignatureRitualsHorizontal />
              <PhilosophyStory />
              <InteractiveSpace />
              <LoyaltyJourney />
              <GiftingExperience />
              <IntimateStories onOpenBooking={() => setIsBookingOpen(true)} />
            </div>

            {/* Guided consultation booking drawer */}
            <BookingWizard isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
          </main>
        </SmoothScroll>
      )}
    </>
  );
}
