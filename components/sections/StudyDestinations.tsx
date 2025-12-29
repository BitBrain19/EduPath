"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useInView } from "framer-motion";
import { useRef } from "react";

const countries = [
  {
    id: "australia",
    name: "Australia",
    flag: "https://flagcdn.com/w320/au.png",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    description: "World-class universities and stunning landscapes",
  },
  {
    id: "usa",
    name: "USA",
    flag: "https://flagcdn.com/w320/us.png",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80",
    description: "Top-ranked institutions and diverse opportunities",
  },
  {
    id: "uk",
    name: "UK",
    flag: "https://flagcdn.com/w320/gb.png",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80",
    description: "Rich academic heritage and cultural excellence",
  },
  {
    id: "canada",
    name: "Canada",
    flag: "https://flagcdn.com/w320/ca.png",
    image: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=600&q=80",
    description: "High-quality education and welcoming environment",
  },
  {
    id: "japan",
    name: "Japan",
    flag: "https://flagcdn.com/w320/jp.png",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
    description: "Innovation, technology, and unique culture",
  },
];

const StudyDestinations = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Study Destinations
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Explore top study destinations around the world with our expert guidance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {countries.map((country, index) => (
            <motion.div
              key={country.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link 
                href={`/countries#${country.id}`}
                onClick={(e) => {
                  // Allow default navigation, smooth scroll will happen via CSS
                }}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={country.image}
                      alt={country.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 right-4">
                      <div className="relative w-16 h-12 bg-white rounded-lg shadow-lg p-1">
                        <Image
                          src={country.flag}
                          alt={`${country.name} flag`}
                          fill
                          className="object-cover rounded"
                        />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {country.name}
                    </h3>
                    <p className="text-gray-600">{country.description}</p>
                    <motion.div
                      className="mt-4 text-primary-600 font-semibold flex items-center"
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                    >
                      Learn More →
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/countries">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
            >
              View All Destinations
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default StudyDestinations;

