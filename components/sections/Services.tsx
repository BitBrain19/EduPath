"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { FaUserGraduate, FaFileAlt, FaPassport, FaBook } from "react-icons/fa";

const services = [
  {
    icon: FaUserGraduate,
    title: "Free Counseling",
    description: "Expert guidance to help you choose the right course and university based on your interests and career goals.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: FaFileAlt,
    title: "Application Support",
    description: "Complete assistance with university applications, document preparation, and submission processes.",
    color: "from-green-500 to-green-600",
  },
  {
    icon: FaPassport,
    title: "Visa Processing",
    description: "Professional visa application support with high success rate. We handle all documentation and procedures.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: FaBook,
    title: "Test Preparation",
    description: "Comprehensive preparation for IELTS, PTE, TOEFL, and other standardized tests with expert tutors.",
    color: "from-orange-500 to-orange-600",
  },
];

const Services = () => {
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
            Our Services
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Comprehensive support for your study abroad journey from start to finish
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -10, rotate: [0, -5, 5, -5, 0] }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full flex flex-col group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:shadow-xl`}
                >
                  <service.icon className="text-white text-2xl" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center flex-grow">
                  {service.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
            >
              View All Services
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

