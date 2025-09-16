// import Image from "next/image";
"use client";
import React from "react";
import fontTitle from "@/lib/font";
import { motion } from 'framer-motion';

const Section01Marque = () => {
  return (
    <div className="flex flex-col my-12 md:my-24 gap-10 container mx-auto text-center">
      <motion.h2
        className={`text-5xl lg:text-7xl font-bold text-main-black ${fontTitle.className}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Un site unique pour {" "} */}
        Sobriété, raffinement et harmonie
        {/* <span className="block">une résidence d&apos;exception</span> */}
      </motion.h2>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >Fruit d&apos;un partenariat d&apos;excellence entre le groupe Saraya Holding et A.Lazrak, cet élégant projet de nouvelle génération a souhaité placer au cœur de l&apos;ensemble de ses études de développement et de conception la mise en valeur de matériaux d&apos;exception.
        <br></br>
        De par leur esthétique et leurs performances techniques, nos sélections de matériaux nobles ont permis d&apos;apporter une vaste palette de solutions et de rendus haut de gamme.  
        
        Une construction durable, pensée pour une pérennité à long terme, pour que votre chez vous d&apos;aujourd&apos;hui soit toujours identique à celui de demain, inchangé dans la longévité.
      </motion.p>
    </div>
  );
};

export default Section01Marque;