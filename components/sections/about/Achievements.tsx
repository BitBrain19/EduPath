"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaTrophy, FaUniversity, FaCertificate, FaHandshake } from "react-icons/fa";

const achievements = [
  {
    icon: FaTrophy,
    title: "Award-Winning Service",
    description: "Recognized as the best education consultancy in Nepal",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    icon: FaUniversity,
    title: "50+ Partner Universities",
    description: "Strong relationships with top universities worldwide",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: FaCertificate,
    title: "Certified Consultants",
    description: "All our consultants are certified and experienced",
    color: "from-green-500 to-green-600",
  },
  {
    icon: FaHandshake,
    title: "Trusted by Thousands",
    description: "5000+ successful student placements",
    color: "from-purple-500 to-purple-600",
  },
];

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
            Our Achievements
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Milestones that reflect our commitment to excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg text-center h-full"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`w-20 h-20 bg-gradient-to-br ${achievement.color} rounded-full flex items-center justify-center mx-auto mb-6`}
                >
                  <achievement.icon className="text-white text-3xl" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {achievement.title}
                </h3>
                <p className="text-gray-600">
                  {achievement.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

