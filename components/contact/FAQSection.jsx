"use client"
import React, { useState } from 'react';
import { Plus, Minus, X, ArrowRight, Sparkles, Send } from 'lucide-react';
import { INITIAL_FAQS } from './constants';
import { askSupportAI } from './geminiService'; 
import Link from 'next/link';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState(null);
  const [isAsking, setIsAsking] = useState(false);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleAiAsk = async (e) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;
    setIsAsking(true);
    const answer = await askSupportAI(aiQuestion);
    setAiAnswer(answer);
    setIsAsking(false);
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-500 leading-relaxed max-w-md">
              Still have any questions? Contact our Team via <a href="mailto:support@nexerabio.com" className="text-blue-900 font-medium hover:underline">support@nexerabio.com</a>
            </p>
          </div>

          {/* AI Helper Tool */}
          <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 mt-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-blue-600" size={20} />
              <h3 className="font-bold text-blue-900">Nexera AI Assistant</h3>
            </div>
            <form onSubmit={handleAiAsk} className="relative">
              <input 
                type="text" 
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                placeholder="Ask me anything about our products..."
                className="w-full bg-white border border-blue-200 rounded-lg py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
              />
              <button 
                disabled={isAsking}
                className="absolute right-2 top-1.5 p-2 text-blue-600 hover:text-blue-800 disabled:opacity-50"
              >
                {isAsking ? <div className="w-5 h-5 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin"></div> : <Send size={20} />}
              </button>
            </form>
            {aiAnswer && (
              <div className="mt-4 p-4 bg-white/80 rounded-lg text-sm text-gray-700 leading-relaxed animate-fade-in border border-blue-100">
                <strong>AI Answer:</strong> {aiAnswer}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {INITIAL_FAQS.map((faq, idx) => (
            <div 
              key={idx} 
              className={`border border-gray-100 rounded-xl overflow-hidden transition-all duration-300 ${openIndex === idx ? 'bg-white shadow-sm' : 'bg-white/50'}`}
            >
              <button 
                onClick={() => toggleAccordion(idx)}
                className="w-full flex items-center justify-between p-5 text-left hover:cursor-pointer"
              >
                <span className="font-semibold text-gray-800 pr-4">{faq.question}</span>
                <div className={`flex-shrink-0 bg-gray-50 p-1.5 rounded-lg transition-transform ${openIndex === idx ? 'rotate-0' : 'rotate-0'}`}>
                  {openIndex === idx ? <X size={18} className="text-gray-500" /> : <Plus size={18} className="text-gray-500" />}
                </div>
              </button>
              
              {openIndex === idx && (
                <div className="px-5 pb-6 animate-slide-down hover:cursor-pointer">
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {faq.answer}
                  </p>
                  <Link href="/contact-us" >
                  <button className="flex items-center gap-2 hover:cursor-pointer bg-gray-50 hover:bg-gray-100 px-4 py-2.5 rounded-full text-sm font-medium text-gray-700 transition-colors">
                    Contact Us Now <ArrowRight size={16} />
                  </button>
                  </Link>
                </div>
              )}
            </div>
          ))}
          
          {/* <button className="w-full py-4 text-center text-sm font-semibold text-gray-500 hover:text-gray-800 transition-colors border border-dashed border-gray-200 rounded-xl mt-4">
            Load More
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
