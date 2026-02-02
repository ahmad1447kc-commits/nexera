
"use client"
import React, { useState, useEffect } from 'react';

const QuoteIcon = () => (
  <svg width="100" height="80" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-cyan-200">
    <path d="M25 45H15C12.2386 45 10 42.7614 10 40V20C10 17.2386 12.2386 15 15 15H25C27.7614 15 30 17.2386 30 20V45ZM30 45V55C30 65 20 75 10 75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M65 45H55C52.2386 45 50 42.7614 50 40V20C50 17.2386 52.2386 15 55 15H65C67.7614 15 70 17.2386 70 20V45ZM70 45V55C70 65 60 75 50 75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const testimonials = [
  {
    id: 1,
    text: "We trust NeXera Bio for pure products and advanced research support. Their dedication to healthcare innovation is making a real difference for patients and practitioners alike.",
    name: "Stella Clark",
    role: "Branch Manager",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 2,
    text: "The consistency in purity and the detailed analytics reports provided by NeXera have completely streamlined our lab's validation process. An indispensable partner.",
    name: "Dr. James Wilson",
    role: "Senior Lead Researcher",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 3,
    text: "Exceptional white label services. The custom packaging was on brand, and the product quality exceeded our highest expectations.",
    name: "Sarah Chen",
    role: "Product Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
  }
];

const Testimonial= () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000); // Auto-rotate every 6 seconds
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setIsAnimating(false);
    }, 500); // Match transition duration
  };

  const current = testimonials[currentIndex];

  return (
    <section className="w-full bg-[#f8fafc] py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-8 md:gap-16">
        
        {/* Left Side: Quote Icon */}
        <div className="flex-shrink-0 pt-2 hidden md:block">
           <QuoteIcon />
        </div>
        
        {/* Right Side: Content */}
        <div className="flex-1">
          
          {/* Mobile Quote Icon */}
          <div className="md:hidden mb-8">
             <QuoteIcon />
          </div>

          <div 
             className={`transition-opacity duration-500 ease-in-out ${isAnimating ? 'opacity-0' : 'opacity-100'}`}
          >
            {/* Testimonial Text */}
            <h3 className="text-2xl md:text-3xl lg:text-[2rem] leading-snug font-medium text-gray-900 mb-12">
              {current.text}
            </h3>

            {/* Author Info */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-200">
                <img 
                  src={current.image} 
                  alt={current.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-900 font-bold text-lg">{current.name}</span>
                <span className="text-gray-500 font-medium text-sm">{current.role}</span>
              </div>
            </div>
          </div>

          {/* Controls / Indicators */}
          <div className="flex gap-2 mt-12">
             {testimonials.map((_, idx) => (
               <button 
                 key={idx}
                 onClick={() => {
                   setIsAnimating(true);
                   setTimeout(() => {
                     setCurrentIndex(idx);
                     setIsAnimating(false);
                   }, 500);
                 }}
                 className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-cyan-500' : 'w-2 bg-gray-300 hover:bg-gray-400'}`}
                 aria-label={`Go to slide ${idx + 1}`}
               />
             ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonial;
