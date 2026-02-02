"use client"
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { useCategories } from '@/lib/hooks/useCategories';
import { selectIsAuthenticated } from '@/store/slices/authSlice';

// --- Icons ---

const ArrowRightIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14"></path>
    <path d="m12 5 7 7-7 7"></path>
  </svg>
);

const CategoryCard = ({ image, title, description, categoryId }) => (
  <div className="bg-white border border-gray-100 p-8 flex flex-col items-start h-full hover:shadow-lg transition-shadow duration-300">
    <div className="mb-8 relative w-20 h-20">
      <img
        src={image}
        alt={title}
       
        className="object-cover rounded-lg"
      />
    </div>
    <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
      {description}
    </p>
    <Link href={`/shop?category=${categoryId}`} className="flex items-stretch group cursor-pointer">
      <span className="bg-gray-100 text-gray-900 text-xs font-bold uppercase tracking-wider px-4 py-2.5 flex items-center group-hover:bg-gray-200 transition-colors">
        View Products
      </span>
      <span className="bg-cyan-300 text-gray-900 px-3 flex items-center justify-center group-hover:bg-cyan-400 transition-colors">
        <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  </div>
);

const ShopAllCard= () => (
  <div className="bg-gradient-to-b from-[#bde0fe] via-[#dcf0ff] to-white p-12 flex flex-col items-center justify-center text-center h-full ">
    <h3 className="text-3xl font-bold text-gray-900 mb-4">SHOP ALL CATEGORIES</h3>
    <p className="text-gray-600 text-sm leading-relaxed max-w-sm mb-8">
      Explore our extensive catalog that caters all the above mentioned focus areas.
    </p>
    <Link href="/shop" className="bg-gray-950 hover:bg-white hover:text-black text-cyan-300   transform hover:scale-105  rounded-full px-8 py-3.5 flex items-center gap-2 text-xs font-bold tracking-widest uppercase  transition-all cursor-pointer group">
      SHOP NOW
      <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  </div>
);

const CategorySection = () => {
  // Check if user is authenticated
  const isAuthenticated = useSelector(selectIsAuthenticated);

  // Fetch categories from API
  const { data: categories = [], isLoading, isError } = useCategories();

  // Don't render section if user is not logged in
  if (!isAuthenticated) {
    return null;
  }

  return (
    <section className="w-full bg-gray-100  pb-20 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto">
          <div className="relative max-w-7xl flex justify-center flex-col mx-auto px-6 pt-20 text-center">
          {/* Badge */}
          <div className='mb-4'>
            <span className="w-2 h-2 bg-cyan-50 border border-cyan-100  p-2 text-black font-semibold  rounded-full "> Our Categories{" "}</span>

   </div>
   <div>

          {/* Headline */}
          <h1 className="text-md md:text-2xl font-semibold text-black mb-10 leading-tight">
          Our Research Focus Areas
          </h1>
</div>
          {/* Subheadline */}





        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <svg
                className="animate-spin h-10 w-10 text-cyan-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <p className="text-sm text-gray-600">Fetching categories...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="text-center py-20">
            <p className="text-red-500">Failed to load categories. Please try again later.</p>
          </div>
        )}

        {/* Categories Grid */}
        {!isLoading && !isError && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0  ">
            {categories.slice(0, 7).map((category, idx) => (
              <div key={category.id} className={idx < 2 ? "mb-2 mx-2" : "m-2"}>
                <CategoryCard
                  image={category.image}
                  title={category.name}
                  description={category.description}
                  categoryId={category.id}
                />
              </div>
            ))}

            {/* Shop All Card */}
            <div className="m-2">
               <ShopAllCard />
            </div>

          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;