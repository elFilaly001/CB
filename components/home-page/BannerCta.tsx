"use client";
import fontTitle from "@/lib/font";
import { Download } from "lucide-react";
import React, { useState } from "react";
import BrochureModal from "./BrochureModal";
import { motion } from 'framer-motion';

const BannerCta = () => {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div
      className=" my-24 bg-cover"
      style={{ backgroundImage: `url(/ai.webp)`, height: '500px' }}
    >
      <div className="py-12 w-full h-full  bg-[#0000008c] transition-opacity duration-700">
        <div className="container mx-auto text-white px-5">
          <div className="flex flex-col gap-3 items-center text-center my-12 ">
            <motion.h2
              className="text-lg mt-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Une nouvelle page s’écrit…
            </motion.h2>
            <motion.p
              className={`text-5xl font-semibold text-second ${fontTitle.className}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Deuxième et dernière phase, une opportunité unique !
            </motion.p>
            <button
              className="flex items-center justify-center gap-2 px-6 py-2 rounded-md border-main border font-bold bg-main hover:bg-transparent hover:text-white group duration-300 ease-in-out transition-all"
              onClick={() => setModalOpen(true)}
            >
              <Download className="h-8 w-8 p-1  rounded-full bg-main text-white group-hover:bg-white group-hover:text-main " />
              Télécharger la brochure
            </button>
            <BrochureModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerCta;
