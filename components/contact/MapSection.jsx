
import React from 'react';

const MapSection = () => {
  // We use the standard Google Maps Embed URL format which allows embedding via a search query.
  // This provides a real, interactive map without requiring a specific Maps API Key in this context.
  const mapUrl = "https://www.google.com/maps?q=Los+Angeles,+CA+Biotechnology+District&output=embed";

  return (
    <div className="w-full py-12 px-4 max-w-7xl mx-auto">
      <div className="relative w-full h-[450px] bg-gray-100 rounded-2xl overflow-hidden shadow-sm border border-gray-100 group">
        <iframe
          title="Nexera Bio Location"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          src={mapUrl}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale-[0.2] contrast-[1.1] transition-all duration-700 group-hover:grayscale-0"
        ></iframe>

        {/* Floating Address Card */}
        <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 bg-white/95 backdrop-blur-sm p-5 rounded-xl shadow-xl border border-gray-100 animate-fade-in pointer-events-none md:pointer-events-auto">
          <h3 className="text-blue-900 font-bold text-lg mb-1">Nexera Bio HQ</h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            11050 Wiles Rd, Coral Springs<br />
           FL 33076, USA
          </p>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            Open: Mon - Fri, 9am - 6pm
          </div>
        </div>

        {/* Custom Map Brand Overlay */}
        <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-white/50 pointer-events-none">
          <span className="text-blue-900 font-bold tracking-tight text-sm">NEXERA <span className="text-gray-400 font-medium">MAPS</span></span>
        </div>
      </div>
    </div>
  );
};

export default MapSection;
