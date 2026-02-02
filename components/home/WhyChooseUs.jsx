'use client';
import React, { useState } from 'react';
import Link from 'next/link';
const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"></path>
    <path d="m12 5 7 7-7 7"></path>
  </svg>
);

const FeatureCard = ({ number, title, description, imageUrl, isActive, onHover }) => {
  return (
    <div
      className={`relative w-full h-[400px] overflow-hidden cursor-pointer transition-all duration-300 ${
        isActive ? 'bg-[#0b0b0b]' : 'bg-gray-900'
      }`}
      onMouseEnter={onHover}
    >
      {/* Background Image - Only visible when active */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out ${
          isActive ? 'opacity-40 scale-105' : 'opacity-0 scale-100'
        }`}
        style={{ backgroundImage: `url(${imageUrl})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-10">

        {/* Number */}
        <div className="w-full flex justify-end">
          <span className={`font-mono text-xl tracking-widest transition-colors ${
            isActive ? 'text-cyan-400' : 'text-gray-500'
          }`}>{number}</span>
        </div>

        {/* Text Content */}
        <div className={`flex flex-col items-start gap-4 mt-auto transform transition-all duration-500 ${
          isActive ? '-translate-y-2' : ''
        }`}>
          <h3 className="text-3xl font-bold text-white leading-tight">
            {title}
          </h3>
          <p className={`text-sm leading-relaxed max-w-sm transition-colors ${
            isActive ? 'text-gray-200' : 'text-gray-400'
          }`}>
            {description}
          </p>
<Link href="/contact-us">
          <div className={`flex items-center gap-2 font-bold text-xs uppercase tracking-wider mt-4 transition-colors ${
            isActive ? 'text-cyan-500' : 'text-gray-600'
          }`}>
            Contact Us
            <span className={`transition-transform ${isActive ? 'translate-x-1' : ''}`}>
              <ArrowRightIcon />
            </span>
          </div>
          </Link>
        </div>

      </div>
    </div>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      number: "01",
      title: "Purity Verified",
      description: "Every batch is HPLC & Mass Spec tested to ensure >99% purity. COAs available on request.",
      imageUrl: "/assets/purity-verified.webp"
    },
    {
      number: "02",
      title: "Lab Grade",
      description: "Produced in GMP compliant facilities under strict environmental controls for stability.",
      imageUrl: "/assets/lab-grade.webp"
    },
    {
      number: "03",
      title: "Fast Shipping",
      description: "Same-day shipping on orders before 2PM EST. Temperature controlled packaging available.",
      imageUrl: "/assets/fast-shipping.webp"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full bg-white py-24 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center">

        {/* Header */}
        <div className="text-center mb-16 md:mb-20 max-w-3xl">
          <div className="inline-block px-4 py-1.5 bg-cyan-50 border border-cyan-100 rounded-full mb-6">
            <span className="text-sm font-semibold text-gray-900 tracking-wide">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-tight">
            Purity, Potency, and Proof: Why We Lead the Peptide Industry
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {features.map((feature, idx) => (
            <FeatureCard
              key={idx}
              {...feature}
              isActive={activeIndex === idx}
              onHover={() => setActiveIndex(idx)}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
