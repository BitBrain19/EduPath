"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaGraduationCap, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const scrollPositionRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      // Store the current scroll position
      scrollPositionRef.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
      
      // Apply styles to prevent scrolling
      const body = document.body;
      const html = document.documentElement;
      
      body.style.position = "fixed";
      body.style.top = `-${scrollPositionRef.current}px`;
      body.style.left = "0";
      body.style.right = "0";
      body.style.width = "100%";
      body.style.overflow = "hidden";
      html.style.overflow = "hidden";
    } else {
      // Restore scroll position
      const scrollY = scrollPositionRef.current;
      const body = document.body;
      const html = document.documentElement;
      
      // Clear all styles
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      body.style.overflow = "";
      html.style.overflow = "";
      
      // Restore scroll position after a brief delay to ensure styles are cleared
      setTimeout(() => {
        window.scrollTo({
          top: scrollY,
          behavior: "auto"
        });
      }, 0);
    }
    
    return () => {
      // Cleanup - always restore scroll when component unmounts or menu closes
      const body = document.body;
      const html = document.documentElement;
      const scrollY = scrollPositionRef.current;
      
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      body.style.overflow = "";
      html.style.overflow = "";
      
      if (scrollY > 0) {
        setTimeout(() => {
          window.scrollTo({
            top: scrollY,
            behavior: "auto"
          });
        }, 0);
      }
    };
  }, [isOpen]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/countries", label: "Countries" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => pathname === href;

  const isHomePage = pathname === "/";
  const hasWhiteBackground = scrolled || isOpen || !isHomePage;
  const shouldShowWhiteText = isHomePage && !scrolled && !isOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        hasWhiteBackground
          ? "bg-white shadow-lg backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group z-10">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <FaGraduationCap className={`text-2xl sm:text-3xl transition-colors ${
                shouldShowWhiteText ? "text-white group-hover:text-gray-200" : "text-primary-600 group-hover:text-primary-700"
              }`} />
            </motion.div>
            <span className={`text-xl sm:text-2xl font-bold transition-colors ${
              shouldShowWhiteText ? "text-white" : "text-primary-600"
            }`}>
              EduPath
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-2 xl:px-3 py-2 text-sm xl:text-base font-medium transition-colors whitespace-nowrap ${
                  isActive(link.href)
                    ? shouldShowWhiteText
                      ? "text-white"
                      : "text-primary-600"
                    : shouldShowWhiteText
                    ? "text-white/90 hover:text-white"
                    : "text-gray-700 hover:text-primary-600"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                      shouldShowWhiteText ? "bg-white" : "bg-primary-600"
                    }`}
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <Link
              href="/free-counseling"
              className="ml-2 xl:ml-4 px-4 xl:px-6 py-2 text-sm xl:text-base bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl font-semibold whitespace-nowrap"
            >
              Free Counseling
            </Link>
          </div>

          {/* Tablet/Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors z-10 ${
              shouldShowWhiteText ? "text-white" : "text-gray-700"
            }`}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsOpen(false);
                // Force scroll restoration
                setTimeout(() => {
                  const scrollY = scrollPositionRef.current;
                  document.body.style.position = "";
                  document.body.style.top = "";
                  document.body.style.left = "";
                  document.body.style.right = "";
                  document.body.style.width = "";
                  document.body.style.overflow = "";
                  document.documentElement.style.overflow = "";
                  if (scrollY > 0) {
                    window.scrollTo({ top: scrollY, behavior: "auto" });
                  }
                }, 100);
              }}
              className="lg:hidden fixed top-16 sm:top-20 left-0 right-0 bottom-0 bg-black/50 z-40"
            />
            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden bg-white shadow-2xl overflow-y-auto max-h-[calc(100vh-4rem)] sm:max-h-[calc(100vh-5rem)] z-50 fixed top-16 sm:top-20 left-0 right-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => {
                        setIsOpen(false);
                        // Force scroll restoration
                        setTimeout(() => {
                          const scrollY = scrollPositionRef.current;
                          document.body.style.position = "";
                          document.body.style.top = "";
                          document.body.style.left = "";
                          document.body.style.right = "";
                          document.body.style.width = "";
                          document.body.style.overflow = "";
                          document.documentElement.style.overflow = "";
                          if (scrollY > 0) {
                            window.scrollTo({ top: scrollY, behavior: "auto" });
                          }
                        }, 100);
                      }}
                      className={`block px-4 py-3 rounded-lg transition-colors text-base ${
                        isActive(link.href)
                          ? "bg-primary-50 text-primary-600 font-semibold"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                >
                  <Link
                    href="/free-counseling"
                    onClick={() => {
                      setIsOpen(false);
                      // Force scroll restoration
                      setTimeout(() => {
                        const scrollY = scrollPositionRef.current;
                        document.body.style.position = "";
                        document.body.style.top = "";
                        document.body.style.left = "";
                        document.body.style.right = "";
                        document.body.style.width = "";
                        document.body.style.overflow = "";
                        document.documentElement.style.overflow = "";
                        if (scrollY > 0) {
                          window.scrollTo({ top: scrollY, behavior: "auto" });
                        }
                      }, 100);
                    }}
                    className="block px-4 py-3 bg-primary-600 text-white rounded-lg text-center font-semibold hover:bg-primary-700 transition-colors mt-2"
                  >
                    Free Counseling
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

