"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FaHistory, FaAward, FaUsers, FaGlobe } from "react-icons/fa";

const CompanyHistory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const milestones = [
    {
      year: "2009",
      title: "Founded",
      description: "EduPath Consultancy was established in Kathmandu with a vision to help Nepalese students achieve their study abroad dreams.",
      icon: FaHistory,
    },
    {
      year: "2015",
      title: "Expansion",
      description: "Expanded services to cover all major study destinations including Australia, USA, UK, Canada, and Japan.",
      icon: FaGlobe,
    },
    {
      year: "2018",
      title: "5000+ Students",
      description: "Reached a milestone of successfully placing over 5000 students in top universities worldwide.",
      icon: FaUsers,
    },
    {
      year: "2024",
      title: "15 Years",
      description: "Celebrating 15 years of excellence with 95% visa success rate and partnerships with 50+ universities.",
      icon: FaAward,
    },
  ];

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Our Journey
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            A legacy of excellence in education consultancy
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-200 to-primary-600"></div>

          <div className="space-y-8 sm:space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                } gap-8`}
              >
                <div className="md:w-1/2">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 shadow-lg"
                  >
                    <div className="flex items-center space-x-4 mb-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center"
                      >
                        <milestone.icon className="text-white text-2xl" />
                      </motion.div>
                      <div>
                        <span className="text-3xl font-bold text-primary-600">
                          {milestone.year}
                        </span>
                        <h3 className="text-2xl font-bold text-gray-900">
                          {milestone.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {milestone.description}
                    </p>
                  </motion.div>
                </div>
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyHistory;

