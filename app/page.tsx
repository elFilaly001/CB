import BannerCta from "@/components/home-page/BannerCta";
import FeaturesGrid from "@/components/home-page/FeaturesGrid";
import FirstBreathHero from "@/components/home-page/FirstBreathHero";
// import Faq from '@/components/home-page/Faq'
import GalerieImage from "@/components/home-page/GalerieImage";
import Hero from "@/components/home-page/Hero";
import HowCanHelpYou from "@/components/home-page/HowCanHelpYou";
import Numbers from "@/components/home-page/Numbers";
import FormContact from "@/components/ui/FormContact";
import fontTitle from "@/lib/font";
import Image from "next/image";
import React from "react";
import IntroSection from "@/components/home-page/IntroSection";

const page = () => {
  return (
    <div>
      <Hero />
      {/* Banner images en mode Hero */}
      <IntroSection />

      <div className="relative w-full h-[400px] md:h-[600px] mb-12">
        <Image
          src="/galerie/slide-1.jpeg"
          alt="Banner 1"
          fill
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 opacity-100"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
      </div>

      <HowCanHelpYou />
      <Numbers />
      <FirstBreathHero />

      <FeaturesGrid />

      {/* <Visit360 /> */}
      <GalerieImage />

      <BannerCta />
      <div id="contact-form">
        <FormContact />
      </div>
      {/* <Faq /> */}
    </div>
  );
};

export default page;
