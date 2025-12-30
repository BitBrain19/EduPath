"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import {
  FaMapMarkerAlt,
  FaGraduationCap,
  FaDollarSign,
  FaLanguage,
} from "react-icons/fa";
import { countries } from "@/data/countriesdata";

const CountriesGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12 sm:space-y-16 md:space-y-20">
          {countries.map((country, index) => (
            <motion.div
              key={country.id}
              id={country.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <motion.div
                className={index % 2 === 1 ? "md:order-2" : ""}
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white/20">
                  <Image
                    src={country.image}
                    alt={country.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-6 right-6">
                    <div className="relative w-24 h-16 bg-white rounded-lg shadow-lg p-2">
                      <Image
                        src={country.flag}
                        alt={`${country.name} flag`}
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h2 className="text-4xl font-bold mb-2">{country.name}</h2>
                    <p className="text-lg">{country.description}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div className={index % 2 === 1 ? "md:order-1" : ""}>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Key Information
                  </h3>
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start space-x-3">
                      <FaGraduationCap className="text-primary-600 text-xl mt-1" />
                      <div>
                        <p className="font-semibold text-gray-900">
                          Universities
                        </p>
                        <p className="text-gray-600">
                          {country.details.universities}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <FaDollarSign className="text-primary-600 text-xl mt-1" />
                      <div>
                        <p className="font-semibold text-gray-900">
                          Tuition Fees
                        </p>
                        <p className="text-gray-600">{country.details.cost}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <FaLanguage className="text-primary-600 text-xl mt-1" />
                      <div>
                        <p className="font-semibold text-gray-900">Language</p>
                        <p className="text-gray-600">
                          {country.details.language}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <FaMapMarkerAlt className="text-primary-600 text-xl mt-1" />
                      <div>
                        <p className="font-semibold text-gray-900">Visa Type</p>
                        <p className="text-gray-600">{country.details.visa}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Highlights
                    </h4>
                    <ul className="space-y-2">
                      {country.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center space-x-2"
                        >
                          <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                          <span className="text-gray-700">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountriesGrid;
