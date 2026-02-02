import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { getCategories } from "@/lib/api/categoryApi";
import { subscribeNewsletter } from "@/lib/api/subscriberApi";
import toast from 'react-hot-toast';

const ArrowRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-400"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const FooterLink = ({ href, children, className = "" }) => (
  <Link
    href={href}
    className={`group relative text-gray-500 hover:text-cyan-600 transition-all duration-300 font-medium text-sm ${className}`}
  >
    <span className="relative z-10">{children}</span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-600 transition-all duration-300 group-hover:w-16"></span>
  </Link>
);

const CategoryCard = ({ category, isExpanded }) => (
  <div className="group">
    <div className="relative overflow-hidden rounded-lg p-1">
      <div className="flex items-center justify-between">
        <span className="text-gray-700 font-medium text-sm">
          {category.name}
        </span>
      </div>
    </div>
  </div>
);

const Footer = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log("Fetching categories...");
        const response = await getCategories();
        console.log("Categories API response:", response);

        if (response && response.data) {
          console.log("Setting categories:", response.data);
          setCategories(response.data);
        } else {
          console.log("No categories data found in response");
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setError("Unable to load categories");
        // Fallback to static categories if API fails
        setCategories([
          {
            id: 1,
            name: "Weight Management",
            slug: "weight-management",
            sku: "WMT",
            description:
              "Peptides are studied for their role in metabolic regulation and appetite control.",
          },
          {
            id: 2,
            name: "Digestive Health",
            slug: "digestive-health",
            sku: "DHA",
            description:
              "Peptides are studied for their role in gut barrier function and microbiome balance.",
          },
          {
            id: 3,
            name: "Cognitive Health",
            slug: "cognitive-health",
            sku: "COG",
            description:
              "Peptides are studied for their neuroprotective properties and cognitive support.",
          },
          {
            id: 4,
            name: "Anti-Aging",
            slug: "anti-aging",
            sku: "AA",
            description:
              "Peptides are studied for their role in cellular regeneration and DNA repair.",
          },
          {
            id: 5,
            name: "Hormone Optimization",
            slug: "hormone-optimization",
            sku: "HO",
            description:
              "Peptides are studied for their role in hormonal balance and endocrine function.",
          },
          {
            id: 6,
            name: "Immunity",
            slug: "immunity",
            sku: "IMU",
            description:
              "Peptides are investigated for their role in immunomodulation.",
          },
          {
            id: 7,
            name: "Sexual Health",
            slug: "sexual-health",
            sku: "SHA",
            description:
              "Peptides are studied for their impact on vascular function and hormonal balance.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();

    // Validate email
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    try {
      await subscribeNewsletter(email);
      toast.success('Successfully subscribed to our newsletter!');
      setEmail(''); // Clear input after success
    } catch (error) {
      const errorMessage = error?.response?.data?.message || 'Failed to subscribe. Please try again.';
      toast.error(errorMessage);
      console.error('Subscription error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="w-full bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        {/* Top Section: Newsletter */}
        <div className="flex flex-col items-center text-center mb-24">
          <Image
            src="/assets/web-logo.png"
            alt="Nexera Logo"
            width={150}
            height={150}
            className="mb-8"
          />
          <p className="text-gray-500 mb-8 max-w-md text-sm md:text-base">
            Get the latest updates on research, innovation, and projects from
            us.
          </p>

          <form onSubmit={handleSubscribe} className="relative w-full max-w-md">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              className="w-full pl-6 pr-14 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 text-gray-900 placeholder-gray-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-50 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <svg className="animate-spin h-5 w-5 text-cyan-400" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <ArrowRightIcon />
              )}
            </button>
          </form>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-100 mb-16"></div>

        {/* Middle Section: Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Column 1: Explore */}
          <div>
            <h4 className="font-bold text-gray-900 text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              <li>
                <FooterLink href="/">Home</FooterLink>
              </li>
              <li>
                <FooterLink href="/about-us">About</FooterLink>
              </li>
              {/* <li><FooterLink href="/blog">Blog</FooterLink></li> */}
              {/* <li><FooterLink href="/faqs">FAQs</FooterLink></li> */}
              <li>
                <FooterLink href="/shop">Shop</FooterLink>
              </li>
              <li>
                <FooterLink href="/contact-us">Contact</FooterLink>
              </li>
            </ul>
          </div>

          {/* Column 2: Contact */}
          <div>
            <h4 className="font-bold text-gray-900 text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-medium">
              <li className="flex items-start gap-2 leading-relaxed">
                <Image
                  src="/assets/location.svg"
                  alt="Location"
                  width={18}
                  height={18}
                  className="mt-0.5 flex-shrink-0"
                />
                <span>11050 Wiles Rd, Coral Springs, FL 33076</span>
              </li>
              <li className="flex items-center gap-2">
                <Image
                  src="/assets/call.svg"
                  alt="Phone"
                  width={18}
                  height={18}
                  className="flex-shrink-0"
                />
                <span>+1 (234) 567 890 00</span>
              </li>
              <li className="flex items-center gap-2">
                <Image
                  src="/assets/sms.svg"
                  alt="Email"
                  width={18}
                  height={18}
                  className="flex-shrink-0"
                />
                <span>nexerabio.info@mail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h4 className="font-bold text-gray-900 text-lg mb-6">Categories</h4>
            {/* <div className="text-xs text-gray-500 mb-2">
              Debug: {loading ? 'Loading...' : `Loaded ${categories.length} categories`}
            </div> */}
            {loading ? (
              <div className="space-y-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-4 bg-gray-200 rounded animate-pulse"
                  ></div>
                ))}
              </div>
            ) : error ? (
              <p className="text-red-500 text-sm">{error}</p>
            ) : categories.length === 0 ? (
              <p className="text-gray-500 text-sm">No categories available</p>
            ) : (
              <div className="space-y-3">
                {categories
                  .slice(0, showAllCategories ? categories.length : 5)
                  .map((category) => (
                    <CategoryCard
                      key={category.id}
                      category={category}
                      isExpanded={showAllCategories}
                    />
                  ))}
                {categories.length > 5 && (
                  <button
                    onClick={() => setShowAllCategories(!showAllCategories)}
                    className="group flex items-center gap-2 text-cyan-600 hover:text-cyan-700  font-medium text-sm"
                  >
                    <span>{showAllCategories ? "View Less" : "View All"}</span>
                    <ArrowRightIcon />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h4 className="font-bold text-gray-900 text-lg mb-6">Follow Us</h4>
            <ul className="space-y-4">
              <li>
                <FooterLink
                  href="https://facebook.com/nexerabio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="https://instagram.com/nexerabio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="https://linkedin.com/company/nexerabio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="https://youtube.com/@nexerabio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Youtube
                </FooterLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-100 mb-8"></div>

        {/* Bottom Section: Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-gray-900">
          <div>Copyright © 2025 NeXeraBio</div>
          <div className="flex gap-6">
            <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
            <FooterLink href="/terms">Terms & Services</FooterLink>
            <FooterLink href="/refund-policy">Refund Policy</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
