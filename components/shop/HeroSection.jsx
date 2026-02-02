import Image from 'next/image';
import React from 'react';

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14 2z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <line x1="10" y1="9" x2="8" y2="9"/>
  </svg>
);



const Badge = ({ icon, text }) => (
  <div className="flex items-center gap-2 bg-[#666666] text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm">
    <span className="text-cyan-400">
      {icon}
    </span>
    <span>{text}</span>
  </div>
);

const ShopHero = () => {
  return (
    <section className="w-full bg-white pt-32 pb-16 md:pb-24 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <div className="flex flex-col items-start">
           {/* Breadcrumbs */}
           <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 md:mb-16 font-light">
             <a href="/" className="hover:text-cyan-600 transition-colors">NeXera Bio</a>
             <span>/</span>
             <span className="text-gray-900 font-normal">Shop</span>
           </nav>

           {/* Heading */}
           <h1 className="text-xl md:text-3xl lg:text-4xl font-medium text-[#0b1120] mb-6 tracking-tight">
             The NeXera Bio Collection
           </h1>

           {/* Subtitle */}
           <p className="text-gray-500 text-md md:text-lg font-light mb-10 max-w-lg">
             Welcome to the Nexera Bio Collection, where cutting-edge biotechnology meets peak physiological performance. This curated selection features our most advanced, high-purity peptides, engineered for those who demand  quality and scientific precision.
           </p>

           {/* Badges */}
           {/* <div className="flex flex-wrap gap-4">
             <Badge icon={<ShieldCheckIcon />} text="ISO 17025" />
             <Badge icon={<LockIcon />} text="FDA" />
             <Badge icon={<FileTextIcon />} text="GLP Compliant" />
           </div> */}
        </div>

        {/* Right Column: Image */}
        <div className="flex justify-center md:justify-end relative">
           {/* 
             Simulating the product shot. 
             Since we can't generate the exact 3D render with the label peeled out, 
             we use a high-quality single vial shot and style it cleanly.
           */}
           <div className="relative h-64 mt-10 w-full max-w-md aspect-square flex items-center justify-center">
              {/* Product Image */}
              <Image
                src="/assets/product-image.svg" 
                alt="NeXera Bio Peptide Vial " 
                fill
                className="h-44 "
              />
              
              {/* Optional: Floating Badge or Tag to simulate the label detail if desired, 
                  but keeping it clean often looks better than a fake label overlay.
              */}
           </div>
        </div>

      </div>
    </section>
  );
};
//add comments
export default ShopHero;
