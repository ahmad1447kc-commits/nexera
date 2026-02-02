
import React, { useState } from 'react';
import { 
  Plus, 
  Image as ImageIcon, 
  RotateCw, 
  Trash2, 
  ChevronDown, 
  PencilLine,
  X
} from 'lucide-react';

const App = () => {
  const [view, setView] = useState<'list' | 'add'>('add'); // Default to 'add' to match the request

  // State for the form
  const [variants, setVariants] = useState([{ id: Date.now() }]);
  const [images, setImages] = useState([
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=200&auto=format&fit=crop'
  ]);

  const addVariant = () => setVariants([...variants, { id: Date.now() }]);

  return (
    <div className="min-h-screen bg-[#F8FAFB] p-4 md:p-8 lg:p-12 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-[#003B4A]">Add New Product</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Basic Details & MG-ML */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Basic Details Card */}
            <section className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
              <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">Basic Details</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">Product Name</label>
                  <input 
                    type="text" 
                    placeholder="5-Amino-1mq" 
                    className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1A1C1E] mb-2">Category Name</label>
                  <div className="relative">
                    <select className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-gray-500">
                      <option>Select Category</option>
                      <option>Immunity</option>
                      <option>Recovery</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                  </div>
                </div>
              </div>
            </section>

            {/* MG-ML Section */}
            <div className="space-y-4">
              {variants.map((variant, index) => (
                <section key={variant.id} className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm relative">
                  <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">MG-ML</h2>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div>
                      <input type="text" placeholder="MG" className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                    </div>
                    <div>
                      <input type="text" placeholder="ML" className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                    </div>
                    <div>
                      <input type="text" placeholder="Quantity" className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div>
                      <input type="text" placeholder="Floor Price" className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                    </div>
                    <div>
                      <input type="text" placeholder="Unit Price" className="w-full bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                    </div>
                  </div>

                  {/* Tier Pricing */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-[#1A1C1E]">Tier Pricing</h3>
                    <div className="flex gap-4">
                      <input type="text" placeholder="Min Qty." className="flex-1 bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                      <input type="text" placeholder="Max Qty." className="flex-1 bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                      <input type="text" placeholder="Price" className="flex-[1.5] bg-[#F8FAFB] border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                      <button className="bg-[#F8FAFB] border border-gray-100 rounded-lg p-3 text-[#1A1C1E] hover:bg-gray-100 transition-colors">
                        <Plus size={20} />
                      </button>
                    </div>
                  </div>

                  {index > 0 && (
                    <button 
                      onClick={() => setVariants(variants.filter(v => v.id !== variant.id))}
                      className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  )}
                </section>
              ))}

              <div className="flex justify-center">
                <button 
                  onClick={addVariant}
                  className="flex items-center space-x-2 bg-white border border-gray-100 px-6 py-3 rounded-xl text-sm font-bold text-[#1A1C1E] shadow-sm hover:shadow-md transition-all active:scale-95"
                >
                  <Plus size={18} />
                  <span>Add Another</span>
                </button>
              </div>
            </div>

            {/* Product Description */}
            <section className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
              <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">Product Description</h2>
              <div className="relative bg-[#F8FAFB] border border-gray-100 rounded-lg p-4 pb-12">
                <p className="text-sm text-slate-600 leading-relaxed">
                  The iPhone 15 delivers cutting-edge performance with the A16 Bionic chip, an immersive Super Retina XDR display, advanced dual-camera system, and exceptional battery life, all encased in stunning aerospace-grade aluminum.
                </p>
                <div className="absolute bottom-4 right-4 text-slate-400">
                  <PencilLine size={20} />
                </div>
              </div>
            </section>

            {/* Action Buttons */}
            <div className="flex justify-end items-center space-x-4 pt-4">
              <button className="px-8 py-3 bg-white border border-gray-100 rounded-lg text-sm font-bold text-[#003B4A] hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button className="px-8 py-3 bg-[#003B73] text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-900/10 hover:bg-[#002e5a] transition-all">
                Publish Product
              </button>
            </div>
          </div>

          {/* Right Column: Upload Media */}
          <div className="lg:col-span-5 space-y-6">
            <section className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
              <h2 className="text-lg font-bold text-[#1A1C1E] mb-6">Upload Media</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1A1C1E] mb-4">Product Image</label>
                  
                  {/* Dropzone Area */}
                  <div className="border border-gray-100 bg-[#F8FAFB] rounded-xl p-6">
                    <div className="border-2 border-dashed border-gray-200 rounded-xl bg-white p-12 flex flex-col items-center justify-center space-y-4 cursor-pointer hover:border-cyan-400 transition-colors group">
                      <div className="bg-cyan-500 text-white rounded-full p-1 group-hover:scale-110 transition-transform">
                        <Plus size={20} />
                      </div>
                      <span className="text-cyan-500 text-sm font-bold">Add Image</span>
                    </div>

                    <div className="flex items-center justify-between mt-6">
                      <button className="flex items-center space-x-2 text-xs font-bold text-gray-400 border border-gray-100 bg-white px-3 py-2 rounded-lg hover:text-gray-600 hover:border-gray-200 transition-all">
                        <ImageIcon size={14} />
                        <span>Browse</span>
                      </button>
                      <button className="flex items-center space-x-2 text-xs font-bold text-gray-400 border border-gray-100 bg-white px-3 py-2 rounded-lg hover:text-gray-600 hover:border-gray-200 transition-all">
                        <RotateCw size={14} />
                        <span>Replace</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Thumbnails Row */}
                <div className="grid grid-cols-3 gap-4">
                  {images.map((img, idx) => (
                    <div key={idx} className="aspect-square rounded-xl bg-[#F8FAFB] border border-gray-100 overflow-hidden relative group">
                      <img src={img} alt="Product view" className="w-full h-full object-contain p-2" />
                      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button className="bg-white p-2 rounded-lg shadow-sm text-gray-400 hover:text-red-500 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        <footer className="mt-12 text-center text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] pb-8">
          HQ Inventory System v2.4.0 &bull; Product Addition Module
        </footer>
      </div>
    </div>
  );
};

export default App;
