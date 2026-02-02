"use client"
import React, { useState } from 'react';
import { 
  ChevronDown, 
  User, 
  ShoppingCart, 
  Send, 
  CheckCircle2, 
  Microscope, 
  Zap, 
  ShieldCheck, 
  Globe2, 
  FlaskConical, 
  Layers, 
  Users2, 
  Leaf, 
  GraduationCap,
  Plus,
  Minus,
  ArrowRight,
  // Link
} from 'lucide-react';
import Link from 'next/link';
import FAQSection from '../contact/FAQSection';
const About = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const stats = [
    { label: 'Product Consistency', value: '100%' },
    { label: 'Partner Satisfaction', value: '98%' },
    { label: 'Quality Standards Met', value: '100%' },
    { label: 'Peptides Distributed', value: '50K+' },
  ];

  const values = [
    { 
      title: 'Traceability & Transparency', 
      description: 'Every peptide we distribute comes with clear documentation, from sourcing to delivery. We prioritize complete transparency so our partners can operate with full confidence.',
      icon: 'flask'
    },
    { 
      title: 'Controlled Production Standards', 
      description: 'We partner exclusively with manufacturers operating under rigorous quality systems, ensuring consistency and stability at every stage of production.',
      icon: 'zap'
    },
    { 
      title: 'Dependable Quality', 
      description: 'Each product is supported by detailed specifications and Certificates of Analysis, delivering the reliability practices need to build and scale their programs.',
      icon: 'shield'
    },
    { 
      title: 'Partner-Focused Approach', 
      description: 'We don\'t sell to consumers or engage in patient-facing marketing. Our focus is entirely on supporting practices with disciplined access and responsive service.',
      icon: 'users'
    },
    { 
      title: 'Scalable Solutions', 
      description: 'From first orders to high-volume programs, we provide consistent access, competitive pricing, and bespoke configurations when your program requirements demand it.',
      icon: 'leaf'
    },
    { 
      title: 'Long-Term Trust', 
      description: 'We communicate clearly, deliver consistently, and build relationships based on operational discipline and mutual growth—not exaggerated claims.',
      icon: 'grad'
    },
  ];

  const faqs = [
    {
      question: "What is the purity level of your peptides?",
      answer: "All of our peptides undergo rigorous HPLC and MS testing to ensure a minimum purity rating of 99% or higher."
    },
    {
      question: "How should I store my peptides once they arrive?",
      answer: "Store in a cool, dry place away from direct sunlight. For long-term storage, refrigeration at 2-8°C is recommended."
    },
    {
      question: "Do you provide third-party lab results?",
      answer: "Yes, we provide comprehensive COA and third-party testing results for every batch we produce."
    },
    {
      question: "How long does shipping typically take?",
      answer: "Standard domestic shipping takes 3-5 business days. International orders typically arrive within 7-14 business days."
    },
    {
      question: "Do you offer bulk or wholesale pricing?",
      answer: "Yes, we have a dedicated wholesale program for research institutions and commercial partners. Contact us for a quote."
    }
  ];

  return (
    <div className="flex flex-col  min-h-screen">
      {/* Navbar */}
      {/* <nav className="bg-nexera-dark text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-teal-400 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
          </div>
          <span className="text-xl font-bold tracking-tight">NEXERA <span className="font-light text-blue-400">BIO</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-[13px] font-medium uppercase tracking-wider text-gray-300">
          <a href="#" className="flex items-center gap-1 hover:text-white transition-colors">Categories <ChevronDown size={14} /></a>
          <a href="#" className="hover:text-white transition-colors">Shop All Products</a>
          <a href="#" className="flex items-center gap-1 hover:text-white transition-colors">Requests <ChevronDown size={14} /></a>
          <a href="#" className="flex items-center gap-1 hover:text-white transition-colors">More <ChevronDown size={14} /></a>
        </div>

        <div className="flex items-center gap-5">
          <User size={20} className="text-gray-400 cursor-pointer hover:text-white transition-colors" />
          <div className="relative">
            <ShoppingCart size={20} className="text-gray-400 cursor-pointer hover:text-white transition-colors" />
            <span className="absolute -top-2 -right-2 bg-nexera-yellow text-black text-[10px] font-bold px-1.5 rounded-full">0</span>
          </div>
        </div>
      </nav> */}

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#ADCEEF] to-[#FFFFFF] h-96 pt-20 pb-16 text-center ">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 mt-28">About Us</h1>
        <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
          <a href="/" className="hover:text-gray-600">Home</a>
          <span>→</span>
          <span className="text-gray-600">About</span>
        </div>
      </section>

      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="bg-cyan-50 border border-cyan-100  py-2 text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">About Nexera Bio</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-6 leading-tight">
            Product integrity matters. Clarity, reliability, and confidence in every peptide we distribute.
          </h2>
          <p className="mt-8 text-gray-500 leading-relaxed text-sm">
            NeXera Bio was founded on a simple belief: product integrity matters. In a category where sourcing can be unclear 
            and consistency can vary, we built NeXera Bio to prioritize traceability, controlled production standards, and 
            dependable quality across every peptide we distribute.
          </p>
          <p className="mt-4 text-gray-500 leading-relaxed text-sm">
            Whether a practice is placing its first order or expanding an established program, our role remains the same: 
            to deliver clarity, reliability, and confidence in the products behind the program. We focus on doing the work 
            correctly, communicating clearly, and delivering a consistent standard every time.
          </p>

          <div className="mt-12 space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-nexera-yellow p-2 rounded-lg text-black">
                <Send size={18} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Consistent Access & Competitive Pricing</h4>
                <p className="text-xs text-gray-500 mt-1">Broad peptide catalog with volume-aware pricing as needs evolve</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-nexera-yellow p-2 rounded-lg text-black">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Rigorous Quality Standards & Documentation</h4>
                <p className="text-xs text-gray-500 mt-1">Clear specifications and Certificates of Analysis for every product</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-nexera-yellow p-2 rounded-lg text-black">
                <Zap size={18} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Predictable Fulfillment & Responsive Support</h4>
                <p className="text-xs text-gray-500 mt-1">Reliable execution and dedicated partner support at every stage</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl shadow-blue-200">
            <img 
              src="/assets/about-us-1.png" 
              alt="Lab Scientist" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-nexera-yellow/10 rounded-full blur-3xl -z-10"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#f8f9fa] py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center">
            <span className="bg-cyan-50 border border-cyan-100 py-2 text-black text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full ">
              Built on Trust
            </span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-[#111] mt-8 tracking-tight">
            A Partner You Can Grow With
          </h2>
          <p className="mt-6 text-gray-500 max-w-2xl mx-auto text-[14px] leading-relaxed">
            NeXera Bio was designed for practices and operators who want a dependable peptide partner they can grow with. <br className="hidden md:block"/> Whether ordering occasionally or operating at higher volume, our partners receive the same level of care and attention.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="bg-[#0c0c0c] h-[220px] p-8 flex flex-col justify-end items-end relative overflow-hidden group hover:bg-[#111] transition-colors duration-300"
              >
                {/* Yellow Dot in Top Left */}
                <div className="absolute top-6 left-6 w-4 h-4 bg-[#47CED1] rounded-full shadow-[0_0_10px_rgba(248,219,70,0.5)]"></div>
                
                {/* Stat Content */}
                <div className="text-right">
                  <div className="text-4xl font-bold text-white mb-1 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-medium text-gray-400 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <span className="bg-cyan-50 border border-cyan-100 py-2 bg-[#47CED1]/30 text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Product-First by Design</span>
        <h2 className="text-4xl font-bold text-gray-900 mt-6 max-w-lg leading-tight">Disciplined Focus on Quality, Consistency, and Documentation</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 mt-16 bg-gray-100 rounded-2xl overflow-hidden border border-gray-100">
          {values.map((v, idx) => (
            <div key={idx} className="bg-gray-50 p-10 hover:bg-white transition-colors group border border-transparent hover:border-gray-200">
              <div className="bg-nexera-yellow w-12 h-12 rounded-lg flex items-center justify-center text-black mb-8 shadow-sm">
                {v.icon === 'flask' && <Microscope size={22} />}
                {v.icon === 'zap' && <FlaskConical size={22} />}
                {v.icon === 'shield' && <ShieldCheck size={22} />}
                {v.icon === 'users' && <Users2 size={22} />}
                {v.icon === 'leaf' && <Leaf size={22} />}
                {v.icon === 'grad' && <GraduationCap size={22} />}
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-4">{v.title}</h4>
              <p className="text-gray-500 text-[13px] leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
    <FAQSection/>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 my-24 grid grid-cols-1 lg:grid-cols-2 h-[450px]">
        <div className="bg-blue-50/50 p-16 flex flex-col justify-center items-start rounded-l-3xl">
          <span className="bg-cyan-50 border border-cyan-100  py-2 text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Partner With Us</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-8 mb-10 leading-tight">
            Experience the NeXera Bio difference — where product integrity meets operational excellence.
          </h2>
          <Link href="/contact-us">
          <button className="bg-black hover:bg-gray-800 hover:cursor-pointer text-white px-8 py-3 rounded-full flex items-center gap-3 transition-all">
            <span className="text-sm font-semibold">Contact Us</span>
            <ArrowRight size={18} />
          </button>
          </Link>
        </div>
        <div className="rounded-r-3xl overflow-hidden shadow-2xl">
          <img 
            src="/assets/about-us-2.png" 
            alt="Laboratory" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

  
    </div>
  );
};

export default About;