import Link from 'next/link';
import React from 'react';

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"></path>
    <path d="m12 5 7 7-7 7"></path>
  </svg>
);

const CustomSynthesis= () => {
  return (
    <section className="w-full bg-gradient-to-b from-[#bde0fe] via-[#dcf0ff] to-white py-24 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Content */}
        <div className="flex flex-col items-start order-2 lg:order-1">
          
          {/* Badge */}
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-cyan-700/20 bg-cyan-600/10 mb-8">
            <span className="text-sm font-bold text-gray-900 tracking-wide">B2B & Research Services</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-gray-900 leading-[1.1] mb-6">
            Custom Synthesis & <br/> White Label Solutions
          </h2>

          {/* Description */}
          <p className="text-[#616161] text-lg leading-relaxed mb-8 max-w-xl">
            Need a specific peptide sequence, custom dosage, or private labeling
            for your institution? Our laboratory offers bespoke synthesis services
            ranging from milligram to kilogram scales with full analytical reporting.
          </p>

          {/* Features List */}
          <ul className="space-y-4 mb-10 w-full">
            {[
                "Custom Sequence Synthesis (>99% Purity)",
                "Private Labelling & Custom Packaging",
                "Bulk Volume Discounts",
                "Comprehensive COA & HPLC Reports"
            ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-gray-600 flex-shrink-0" />
                    <span className="text-[#616161]  text-lg">{item}</span>
                </li>
            ))}
          </ul>

          {/* CTA Button */}
          <Link href="/contact-us">
          <button className="bg-gray-950 cursor-pointer text-white rounded-full px-8 py-4 flex items-center gap-3 text-xs font-bold tracking-widest uppercase hover:bg-gray-800 hover:scale-105 transition-all ">
            Contact Us
            <ArrowRightIcon />
          </button>
          </Link>
        </div>

        {/* Right Column: Image */}
        <div className="relative order-1 lg:order-2 h-full min-h-[400px] md:min-h-[600px] w-full">
            <div className="relative w-full h-full rounded-2xl overflow-hidden  bg-white">
                {/* 
                   Using a high-quality stock image of a gloved hand holding a vial.
                   The styling aims to replicate the clean, clinical look of the reference.
                */}
                <img 
                  src="/assets/custom-synthesis.webp" 
                  alt="Scientist holding a custom peptide vial" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Decorative overlay to match the 'white label' vibe */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none"></div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default CustomSynthesis;