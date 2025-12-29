"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FaMapMarkerAlt, FaGraduationCap, FaDollarSign, FaLanguage } from "react-icons/fa";

const countries = [
  {
    id: "australia",
    name: "Australia",
    flag: "https://flagcdn.com/w320/au.png",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "World-class universities and stunning landscapes await you in Australia.",
    details: {
      universities: "43 universities",
      cost: "AUD $20,000 - $45,000/year",
      language: "English",
      visa: "Student Visa (Subclass 500)",
    },
    highlights: [
      "High-quality education system",
      "Post-study work opportunities",
      "Beautiful natural landscapes",
      "Multicultural society",
    ],
  },
  {
    id: "usa",
    name: "USA",
    flag: "https://flagcdn.com/w320/us.png",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    description: "Top-ranked institutions and diverse opportunities in the United States.",
    details: {
      universities: "4000+ universities",
      cost: "USD $20,000 - $60,000/year",
      language: "English",
      visa: "F-1 Student Visa",
    },
    highlights: [
      "World's best universities",
      "Research opportunities",
      "Diverse culture",
      "Career prospects",
    ],
  },
  {
    id: "uk",
    name: "United Kingdom",
    flag: "https://flagcdn.com/w320/gb.png",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    description: "Rich academic heritage and cultural excellence in the UK.",
    details: {
      universities: "130+ universities",
      cost: "GBP £10,000 - £38,000/year",
      language: "English",
      visa: "Student Visa (Tier 4)",
    },
    highlights: [
      "Prestigious universities",
      "Shorter degree programs",
      "Rich history and culture",
      "Global recognition",
    ],
  },
  {
    id: "canada",
    name: "Canada",
    flag: "https://flagcdn.com/w320/ca.png",
    image: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=800&q=80",
    description: "High-quality education and welcoming environment in Canada.",
    details: {
      universities: "96 universities",
      cost: "CAD $15,000 - $35,000/year",
      language: "English/French",
      visa: "Study Permit",
    },
    highlights: [
      "Affordable education",
      "Post-graduation work permit",
      "Safe and welcoming",
      "High quality of life",
    ],
  },
  {
    id: "japan",
    name: "Japan",
    flag: "https://flagcdn.com/w320/jp.png",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    description: "Innovation, technology, and unique culture in Japan.",
    details: {
      universities: "780+ universities",
      cost: "JPY ¥500,000 - ¥1,500,000/year",
      language: "Japanese/English",
      visa: "Student Visa",
    },
    highlights: [
      "Cutting-edge technology",
      "Unique culture",
      "Scholarship opportunities",
      "Strong economy",
    ],
  },
];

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
                        <p className="font-semibold text-gray-900">Universities</p>
                        <p className="text-gray-600">{country.details.universities}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <FaDollarSign className="text-primary-600 text-xl mt-1" />
                      <div>
                        <p className="font-semibold text-gray-900">Tuition Fees</p>
                        <p className="text-gray-600">{country.details.cost}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <FaLanguage className="text-primary-600 text-xl mt-1" />
                      <div>
                        <p className="font-semibold text-gray-900">Language</p>
                        <p className="text-gray-600">{country.details.language}</p>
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
                    <h4 className="font-semibold text-gray-900 mb-3">Highlights</h4>
                    <ul className="space-y-2">
                      {country.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center space-x-2">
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

