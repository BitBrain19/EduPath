"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { servicesDetailData } from "@/data/servicesdata";

const ServicesList = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12 sm:space-y-16 md:space-y-20">
          {servicesDetailData.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <motion.div
                className={`${index % 2 === 1 ? "md:order-2" : ""}`}
                whileHover={{ scale: 1.05 }}
              >
                <div
                  className={`${service.bgColor} rounded-2xl p-12 h-full flex flex-col items-center justify-center`}
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`w-32 h-32 bg-gradient-to-br ${service.color} rounded-full flex items-center justify-center mb-8`}
                  >
                    <service.icon className="text-white text-5xl" />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
                    {service.title}
                  </h2>
                  <p className="text-gray-700 text-lg text-center mb-6">
                    {service.description}
                  </p>
                </div>
              </motion.div>

              <motion.div className={index % 2 === 1 ? "md:order-1" : ""}>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    What&apos;s Included
                  </h3>
                  <ul className="space-y-4 mb-8">
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 + idx * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <FaCheckCircle className="text-green-500 text-xl mt-1 flex-shrink-0" />
                        <span className="text-gray-700 text-lg">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Link href="/free-counseling">
                    <motion.button
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:shadow-xl transition-all`}
                    >
                      <span>Get Started</span>
                      <FaArrowRight />
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
