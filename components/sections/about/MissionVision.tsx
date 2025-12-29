"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaBullseye, FaEye, FaHandshake } from "react-icons/fa";

const MissionVision = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg h-full"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-6"
              >
                <FaBullseye className="text-white text-3xl" />
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                To empower Nepalese students with expert guidance and comprehensive support
                to achieve their study abroad dreams. We are committed to providing
                transparent, personalized, and reliable consultancy services that open doors
                to world-class education opportunities.
              </p>
            </motion.div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg h-full"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-6"
              >
                <FaEye className="text-white text-3xl" />
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                To become Nepal's most trusted and leading education consultancy, recognized
                for excellence in student placement, visa success, and comprehensive support.
                We envision a future where every aspiring student has access to quality
                education guidance and achieves their academic and career goals.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12"
        >
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white"
          >
            <div className="flex items-center space-x-4 mb-6">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center"
              >
                <FaHandshake className="text-white text-2xl" />
              </motion.div>
              <h2 className="text-3xl font-bold">Our Core Values</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-2">Integrity</h3>
                <p className="text-white/90">
                  Transparent and honest in all our dealings
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Excellence</h3>
                <p className="text-white/90">
                  Committed to delivering the highest quality service
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Student-Centric</h3>
                <p className="text-white/90">
                  Your success is our top priority
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVision;

