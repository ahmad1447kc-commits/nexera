"use client"
import React from 'react';
import { CONTACT_CARDS, SOCIAL_LINKS } from './constants';

const ContactInfo = () => {
  return (
    <div className="space-y-4 h-full flex flex-col justify-between">
      {CONTACT_CARDS.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="bg-gradient-to-b from-blue-100 to-white/50 border border-blue-50/50 p-6 rounded-xl flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-white p-2 rounded-lg shadow-sm mb-3">
              <Icon size={20} className="text-blue-900" />
            </div>
            <span className="text-gray-700 font-medium text-sm">{card.content}</span>
          </div>
        );
      })}

      <div className="bg-gradient-to-b from-blue-100 to-white/50 border border-blue-50/50 p-6 rounded-xl flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow">
        <div className="flex gap-4 mb-3">
          {SOCIAL_LINKS.map((link, idx) => {
            const Icon = link.icon;
            return (
              <a
                key={idx}
                href={link.url}
                className="bg-white p-2.5 rounded-lg text-blue-900 shadow-sm hover:bg-blue-50 transition-colors"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
        <span className="text-gray-700 font-medium text-sm">Social Profiles</span>
      </div>
    </div>
  );
};

export default ContactInfo;
