"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: FaMapMarkerAlt,
      title: "Address",
      content: "Putalisadak, Kathmandu 44600, Nepal",
      link: "https://maps.google.com/?q=Putalisadak,Kathmandu",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: FaPhone,
      title: "Phone",
      content: "+977 985-1234567",
      link: "tel:+9779851234567",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: FaEnvelope,
      title: "Email",
      content: "info@edupath.com.np",
      link: "mailto:info@edupath.com.np",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: FaClock,
      title: "Office Hours",
      content: "Sun-Fri: 9:00 AM - 6:00 PM",
      link: null,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">Get in Touch</h2>
        <div className="space-y-4">
          {contactDetails.map((detail, index) => (
            <motion.div
              key={detail.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 5 }}
            >
              {detail.link ? (
                <Link href={detail.link} target={detail.link.startsWith("http") ? "_blank" : undefined}>
                  <div className={`${detail.bgColor} rounded-lg p-4 flex items-start space-x-4 hover:shadow-md transition-all cursor-pointer`}>
                    <detail.icon className={`${detail.color} text-2xl mt-1`} />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{detail.title}</h3>
                      <p className="text-gray-700">{detail.content}</p>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className={`${detail.bgColor} rounded-lg p-4 flex items-start space-x-4`}>
                  <detail.icon className={`${detail.color} text-2xl mt-1`} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{detail.title}</h3>
                    <p className="text-gray-700">{detail.content}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center space-x-4">
          <FaWhatsapp className="text-4xl" />
          <div>
            <h3 className="text-xl font-bold mb-1">Chat on WhatsApp</h3>
            <p className="text-green-50">Get instant responses from our team</p>
          </div>
        </div>
        <Link href="https://wa.me/9779851234567" target="_blank" rel="noopener noreferrer">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 w-full bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
          >
            Start Chat
          </motion.button>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default ContactInfo;

