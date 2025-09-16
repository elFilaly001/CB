"use client";

import fontTitle from "@/lib/font";
import Image from "next/image";
import { motion } from 'framer-motion';

const FirstBreathHero = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };
  return (
    <>
      <div className="py-12 gap-10  z-10">
        <div className="flex flex-col gap-5 lg:w-3/4 text-center my-4 container mx-auto">
          <motion.h2
            className={`text-5xl lg:text-7xl font-bold text-main-black ${fontTitle.className}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Saraya Holding & A.Lazrak Group
            <span className="block">Un partenariat d’excellence</span>
          </motion.h2>
          <motion.div
            className="flex flex-col gap-3 md:gap-2 text-black mt-3 md:mt-5 pb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
          >
            <motion.p variants={itemVariants}>
              Partie intégrante de l’ADN des fondateurs de la marque, cette
              culture de l’innovation et de l’authenticité est cultivée chaque
              jour par l’ensemble de nos collaborateurs afin de proposer sur nos
              marchés des solutions toujours renouvelées.
            </motion.p>
            <motion.p variants={itemVariants}>
              Ce partenariat d’expertise autour de la prestigieuse marque Clé
              Blanche ambitionne donc de donner naissance à des projets de très
              haut standing, centrés autour de la qualité, de la recherche
              d’innovation et de l’expérience du nouvel habitat.
            </motion.p>
            <motion.p variants={itemVariants}>Une vision commune d’excellence.</motion.p>
          </motion.div>
        </div>
        <div className="relative w-full h-[400px] md:h-[760px]">
          <Image
            src="/saraya.webp"
            alt="Banner 1"
            fill
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 opacity-100"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
        </div>
      </div>
    </>
  );
};

export default FirstBreathHero;
