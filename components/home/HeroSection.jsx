"use client"

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function HeroSection() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Vitality";
  const typingSpeed = 150; // milliseconds per character
  const deletingSpeed = 100; // milliseconds per character when deleting
  const pauseTime = 2000; // pause before deleting

  useEffect(() => {
    let currentIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const animate = () => {
      if (!isDeleting) {
        // Typing
        if (currentIndex <= fullText.length) {
          setDisplayedText(fullText.slice(0, currentIndex));
          currentIndex++;
          timeoutId = setTimeout(animate, typingSpeed);
        } else {
          // Pause before deleting
          timeoutId = setTimeout(() => {
            isDeleting = true;
            animate();
          }, pauseTime);
        }
      } else {
        // Deleting
        if (currentIndex > 0) {
          currentIndex--;
          setDisplayedText(fullText.slice(0, currentIndex));
          timeoutId = setTimeout(animate, deletingSpeed);
        } else {
          // Pause before typing again
          timeoutId = setTimeout(() => {
            isDeleting = false;
            animate();
          }, 500);
        }
      }
    };

    animate();

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/assets/home-hero-section.webp"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
            quality={100}
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-cyan-900/30 to-blue-900/40"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full text-sm font-semibold mb-8">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            Everything You Need in One Partner{" "}
          </div>

          {/* Headline */}
          <h1 className="text-2xl md:text-5xl font-bold text-white mb-3 leading-tight">
            Redefining the Science of{" "}
            <span className="inline-block">
              {displayedText}
              <span className="animate-pulse">|</span>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-md md:text-xl text-gray-100 mb-8 max-w-4xl mx-auto leading-relaxed">
            Step into the future of longevity. Our pharmaceutical-grade peptides
            are curated to support cellular health, rejuvenation, and holistic
            well-being—helping you feel your best at any age.{" "}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/shop">
            <button className="px-8 py-4 bg-black text-[#47CED1] rounded-full font-semibold hover:bg-white hover:text-black transition-all transform hover:scale-105 hover:cursor-pointer shadow-sm ">
                
              <span>Shop Now </span>
              <ArrowRight className="inline-block ml-2" />
            </button>
            </Link>
            
          </div>

       
        </div>
      </section>
    </main>
  );
}
