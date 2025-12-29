"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FaAward, FaUsers, FaCheckCircle, FaGlobe } from "react-icons/fa";

const stats = [
  {
    icon: FaAward,
    number: 15,
    suffix: "+",
    label: "Years of Experience",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: FaUsers,
    number: 5000,
    suffix: "+",
    label: "Students Placed",
    color: "from-green-500 to-green-600",
  },
  {
    icon: FaCheckCircle,
    number: 95,
    suffix: "%",
    label: "Visa Success Rate",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: FaGlobe,
    number: 50,
    suffix: "+",
    label: "Partner Universities",
    color: "from-orange-500 to-orange-600",
  },
];

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <div ref={ref}>{count}{suffix}</div>;
};

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    "Expert consultants with years of experience",
    "Personalized guidance for each student",
    "Strong relationships with top universities",
    "End-to-end support from application to visa",
    "Transparent process with no hidden fees",
    "Proven track record of success",
  ];

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Trusted by thousands of students for their study abroad journey
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.05 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <stat.icon className="text-white text-2xl" />
                </motion.div>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-xl"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            What Makes Us Different
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="flex items-start space-x-3"
              >
                <FaCheckCircle className="text-green-500 text-xl mt-1 flex-shrink-0" />
                <span className="text-gray-700 text-lg">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

