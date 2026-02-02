"use client"
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';
// import { FAQItem } from './types';
//sdsdsd
export const INITIAL_FAQS = [
  {
    question: "What is the purity level of your peptides?",
    answer: "All of our peptides undergo rigorous HPLC and MS testing to ensure a minimum purity rating of 99% or higher. Certificates of Analysis are available upon request for every batch."
  },
  {
    question: "How should I store my peptides once they arrive?",
    answer: "For long-term storage, we recommend keeping lyophilized peptides in a freezer at -20°C. Once reconstituted, they should be stored at 4°C and used within 1-2 weeks for optimal stability."
  },
  {
    question: "Do you provide third-party lab results?",
    answer: "Yes, we partner with independent laboratories to verify our internal results. Transparency is a core value at Nexera Bio, and we provide third-party verification for all our major product lines."
  },
  {
    question: "How long does shipping typically take?",
    answer: "Orders are typically processed within 24 hours. Domestic shipping usually takes 2-4 business days, while international orders can take 7-14 business days depending on customs."
  },
  {
    question: "Do you offer bulk or wholesale pricing?",
    answer: "We do offer tiered pricing for larger quantities. Please contact our wholesale department via the form above or email support@nexerabio.com for a custom quote."
  }
];

export const CONTACT_CARDS = [
  {
    icon: Mail,
    content: "support@nexerabio.com"
  },
  {
    icon: Phone,
    content: "+1 00000 00000"
  },
  {
    icon: MapPin,
    content: "11050 Wiles Rd, Coral Springs, FL 33076, USA"
  }
];

export const SOCIAL_LINKS = [
  { icon: Facebook, url: "#" },
  { icon: Twitter, url: "#" },
  { icon: Linkedin, url: "#" }
];
