"use client";

import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { counselingHeroData } from "@/data/counselingdata";

const CounselingHero = () => {
  return (
    <section className="relative min-h-[50vh] flex items-center bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-white max-w-3xl mx-auto"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block mb-6"
          >
            <FaGraduationCap className="text-6xl" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            {counselingHeroData.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200">
            {counselingHeroData.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CounselingHero;
