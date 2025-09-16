"use client";

import { motion } from "framer-motion";
import fontTitle from "@/lib/font";

const IntroSection = () => {
  return (
    <div className="container mx-auto my-24 grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
      <div className="flex flex-col gap-4 p-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`text-5xl lg:text-7xl font-semibold text-main-black ${fontTitle.className}`}
        > 
          Conjuguant style de vie urbain et ambiance sereine
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`text-lg ${fontTitle.className}`}
        >
          L&apos;ultime chapitre s&apos;ouvre 
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Nichée au cœur du quartier résidentiel prisé de Souissi, à deux pas
          du domaine Dar Essalam et du Royal Golf, Clé Blanche incarne un art
          de vivre rare, à la croisée du confort urbain et de l&apos;évasion
          naturelle.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          La première phase, aujourd&apos;hui livrée, témoigne de la promesse tenue
          : offrir un cadre de vie paisible, raffiné, et harmonieusement
          intégré dans un environnement préservé.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Pensé comme un écrin de verdure, le projet conjugue architecture
          contemporaine, espaces ouverts et matériaux de qualité, pour créer
          des lieux de vie qui respirent la sérénité. Ici, l&apos;espace se vit
          pleinement : lumière naturelle, volumes généreux, circulation fluide
          entre intérieur et extérieur.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Une continuité inspirée, un nouveau chapitre
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Dans la continuité de la première phase, le second chapitre Clé
          Blanche Souissi s&apos;inscrit dans la même philosophie d&apos;exigence, de
          discrétion et de bien-être. Chaque détail est pensé pour prolonger
          cette expérience résidentielle unique à Rabat.
        </motion.p>
      </div>
      <div>
        <img
          src="/SiteWeb_TrancheII.jpg"
          alt="Tranche 1"
          className="w-full"
        />
      </div>
    </div>
  );
};

export default IntroSection;