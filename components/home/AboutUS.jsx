"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
/* ---------------- ICONS ---------------- */

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);

const AtomIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="2" />
    <path d="M12 2a10 10 0 0 1 10 10" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

/* ---------------- ANIMATION VARIANTS ---------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ---------------- COMPONENT ---------------- */

const AboutSection = () => {
  return (
    <section className="w-full bg-white py-20 lg:py-28 px-4 md:px-8 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* LEFT COLUMN */}
        <div className="flex flex-col justify-between relative">
          <div className="inline-block px-4 py-1.5 w-[180px] bg-cyan-50 border border-cyan-100 rounded-full mb-8">
            <span className="text-sm font-semibold text-gray-900 tracking-wide">
              About NeXera Bio
            </span>
          </div>

          <div className="relative h-[400px] rounded-sm overflow-hidden">
            <Image
              src="/assets/about-us-section.webp"
              alt="NeXera Bio"
              fill
              className="object-cover"
            />
          </div>

          <div className="absolute -z-10 -bottom-6 -left-6 w-full h-full border-2 border-gray-100 rounded-sm" />
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col items-start">
          <h2 className="text-2xl md:text-5xl font-bold text-gray-900 leading-[1.15] mb-6">
            We are driven by curiosity and guided by precision, Bridging the Gap
            Between Synthesis and Discovery
          </h2>

          <div className="space-y-6 text-gray-500 text-lg leading-relaxed mb-10">
            <p>
              Founded by a team of biochemists and research logistics experts,
              NeXera Bio was created to address a critical need in the scientific
              community: the lack of reliable, transparently tested research
              peptides.
            </p>
            <p>
              We understand that the validity of your research depends entirely
              on the quality of your reagents.
            </p>
          </div>

          {/* ANIMATED FEATURES */}
          <motion.div
            className="flex flex-col gap-8 mb-10 w-full"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div className="flex items-start gap-5" variants={itemVariants}>
              <div className="w-12 h-12 rounded-full bg-[#47CED1] flex items-center justify-center">
                <SendIcon />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Proven Collaboration with Global Institutions
                </h3>
                <p className="text-gray-500">Trusted by leading global partners</p>
              </div>
            </motion.div>

            <motion.div className="flex items-start gap-5" variants={itemVariants}>
              <div className="w-12 h-12 rounded-full bg-[#47CED1] flex items-center justify-center">
                <FileTextIcon />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Certified and Accredited Development Facilities
                </h3>
                <p className="text-gray-500">
                  Certified for quality and compliance
                </p>
              </div>
            </motion.div>

            <motion.div className="flex items-start gap-5" variants={itemVariants}>
              <div className="w-12 h-12 rounded-full bg-[#47CED1] flex items-center justify-center">
                <AtomIcon />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Fast Turnaround Times & Transparent Reporting
                </h3>
                <p className="text-gray-500">
                  Quick results with clear reporting
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* CTA */}
              <Link href="/about-us">
          <button className="group bg-gray-950 hover:bg-gray-200 hover:text-black hover:cursor-pointer text-[#47CED1] px-8 py-3.5 rounded-full font-medium flex items-center gap-2 transition">
            Learn More
            <span className="group-hover:translate-x-1 transition-transform">
              <ArrowRightIcon />
            </span>
          </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
