"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { selectTotalItems } from "@/store/slices/cartSlice";
import { useCategories } from "@/lib/hooks/useCategories";

// --- Icons ---

const ChevronDownIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const UserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

// --- Data ---

const REQUEST_DATA = [
  { title: "Custom Formulation" },
  { title: "Wholesale Account" },
  { title: "Lab Analysis Request" },
  { title: "Partnership Inquiry" },
];

const MORE_DATA = [
  { title: "About Us", href: "/about-us" },
  { title: "Contact Us", href: "/contact-us" },
  { title: "Peptide Calculator", href: "/peptide-calculator" },
  { title: "Request a COA", href: "/coa-form" },
];

// --- Sub-Components ---

const CategoryMegaMenu = ({
  data,
  viewAllLabel,
  onLinkClick,
  isLoading = false,
}) => {
  // Determine number of columns based on category count
  const getColumnsCount = () => {
    const count = data.length;
    if (count <= 2) return 1;
    if (count <= 4) return 2;
    return 3; // max 3 columns
  };

  // Distribute items into columns
  const getColumns = () => {
    const columnsCount = getColumnsCount();
    const maxItemsPerColumn = Math.ceil(data.length / columnsCount);
    const columns = [];

    for (let i = 0; i < columnsCount; i++) {
      const start = i * maxItemsPerColumn;
      const end = start + maxItemsPerColumn;
      columns.push(data.slice(start, end));
    }

    return columns;
  };

  // Get width based on columns count
  const getMenuWidth = () => {
    const columnsCount = getColumnsCount();
    switch (columnsCount) {
      case 1:
        return "w-[300px]";
      case 2:
        return "w-[600px]";
      case 3:
        return "w-[800px]";
      default:
        return "w-[800px]";
    }
  };

  // Get grid columns class
  const getGridColsClass = () => {
    const columnsCount = getColumnsCount();
    switch (columnsCount) {
      case 1:
        return "grid-cols-1";
      case 2:
        return "grid-cols-2";
      case 3:
        return "grid-cols-3";
      default:
        return "grid-cols-3";
    }
  };

  const columns = getColumns();
  const menuWidth = getMenuWidth();
  const gridColsClass = getGridColsClass();

  // Show loading spinner
  if (isLoading) {
    return (
      <div className="w-[800px] p-12 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg
            className="animate-spin h-8 w-8 text-cyan-600"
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
    );
  }

  // Handle empty data
  if (!data || data.length === 0) {
    return (
      <div className={`${menuWidth} p-12 text-center`}>
        <p className="text-sm text-gray-600">No categories available</p>
      </div>
    );
  }

  return (
    <div className={`grid ${gridColsClass} gap-8 p-6 ${menuWidth}`}>
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className="flex flex-col gap-6">
          {column.map((item, idx) => (
            <CategoryMenuItem
              key={idx}
              {...item}
              href={`/shop?category=${item.id}`}
              onClick={onLinkClick}
            />
          ))}

          {/* 'View All' Button at the bottom of the last column */}
          {columnIndex === columns.length - 1 && (
            <div className="mt-auto pt-4 border-t border-gray-100">
              <Link
                href="/shop"
                onClick={onLinkClick}
                className="text-sm font-bold text-gray-900 hover:text-cyan-600 transition-colors flex items-center gap-2 uppercase tracking-wide group"
              >
                {viewAllLabel}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const CategoryMenuItem = ({ image, title, desc, href = "#", onClick }) => (
  <Link href={href} onClick={onClick} className="flex items-start gap-3 group">
    {image ? (
      <div className="relative w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 transition-all">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
    ) : (
      <div className="mt-1 p-2 bg-cyan-50 rounded-lg group-hover:bg-cyan-100 transition-colors text-cyan-600">
        <div className="w-6 h-6 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>
    )}
    <div>
      <h4 className="text-sm font-bold text-gray-900 group-hover:text-cyan-600 transition-colors">
        {title}
      </h4>
      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</p>
    </div>
  </Link>
);

const SimpleMenu = ({ data, onLinkClick }) => (
  <div className="w-56 p-2">
    {data.map((item, idx) => (
      <Link
        key={idx}
        href={item.href}
        onClick={onLinkClick}
        className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-cyan-50 hover:text-cyan-600 rounded-md transition-colors"
      >
        {item.title}
      </Link>
    ))}
  </div>
);

// --- Header Component ---

const Header = () => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const cartItemCount = useSelector(selectTotalItems);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState(null);

  // Fetch categories from API
  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useCategories();

  // Transform categories for navbar
  const CATEGORIES_DATA = categories.map((cat) => ({
    id: cat.id,
    image: cat.image,
    title: cat.name,
    desc: cat.description
      ? cat.description.substring(0, 50) + "..."
      : "No description available",
  }));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileItem = (name) => {
    if (expandedMobileItem === name) setExpandedMobileItem(null);
    else setExpandedMobileItem(name);
  };

  // Close desktop dropdown when link is clicked
  const handleCloseDropdown = () => {
    setHoveredNav(null);
  };

  // Close mobile sidebar when link is clicked
  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
    setExpandedMobileItem(null);
  };

  return (
    <>
      <header
        className={`fixed z-50 left-1/2 -translate-x-1/2 transition-all duration-1000 ease-in-out will-change-transform
          ${
            isScrolled
              ? "top-0 w-full rounded-none max-w-none"
              : "top-4 md:top-6 w-[calc(100%-1.5rem)] md:w-[calc(100%-2rem)] max-w-[1400px] rounded-full"
          }
        `}
      >
        <div
          className={`relative shadow-lg transition-all duration-500 ease-in-out px-4 sm:px-6 md:px-8 flex items-center justify-between
             ${isHomePage ? "bg-white" : "bg-black"}
             ${isScrolled ? "py-4 rounded-none border-b border-gray-100/50" : "py-3 md:py-2 rounded-full"}
          `}
        >
          {/* Left: Logo */}
          <div className="flex-shrink-0 cursor-pointer z-10">
            <Link href="/">
              <Image
                src="/assets/web-logo.png"
                alt="Nexera Logo"
                width={100}
                height={100}
              />
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 h-full">
            {/* Categories */}
            <div
              className="relative group h-full"
              onMouseEnter={() => setHoveredNav("categories")}
              onMouseLeave={() => setHoveredNav(null)}
            >
              <button
                className={`flex items-center hover:cursor-pointer gap-1.5 text-sm font-semibold tracking-widest transition-colors uppercase h-full ${isHomePage ? "text-gray-700 hover:text-cyan-600" : "text-white hover:text-cyan-400"}`}
              >
                Categories
                <ChevronDownIcon
                  className={`transition-transform duration-300 ${hoveredNav === "categories" ? "rotate-180 text-cyan-600" : isHomePage ? "text-gray-400" : "text-gray-300"}`}
                />
              </button>

              <div
                className={`absolute top-full -left-20 pt-10 transition-all duration-300 transform origin-top
                  ${hoveredNav === "categories" ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-2 invisible"}
                `}
              >
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden relative z-50">
                  {categoriesError ? (
                    <div className="w-[300px] p-8 text-center">
                      <p className="text-sm text-red-500">
                        Failed to load categories
                      </p>
                    </div>
                  ) : (
                    <CategoryMegaMenu
                      data={CATEGORIES_DATA}
                      viewAllLabel="All Categories"
                      onLinkClick={handleCloseDropdown}
                      isLoading={categoriesLoading}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Shop All Products - Now a simple link without dropdown */}
            <Link
              href="/shop"
              className={`text-sm font-semibold tracking-widest transition-colors uppercase h-full flex items-center ${isHomePage ? "text-gray-700 hover:text-cyan-600" : "text-white hover:text-cyan-400"}`}
            >
              Shop All Products
            </Link>

            {/* Requests */}
            {/* <div 
              className="relative group h-full"
              onMouseEnter={() => setHoveredNav('requests')}
              onMouseLeave={() => setHoveredNav(null)}
            >
              <button className={`flex items-center hover:cursor-pointer gap-1.5 text-sm font-semibold tracking-widest transition-colors uppercase h-full ${isHomePage ? 'text-gray-700 hover:text-cyan-600' : 'text-white hover:text-cyan-400'}`}>
                Requests
                <ChevronDownIcon className={`transition-transform duration-300 ${hoveredNav === 'requests' ? 'rotate-180 text-cyan-600' : isHomePage ? 'text-gray-400' : 'text-gray-300'}`} />
              </button>
              <div 
                className={`absolute top-full left-0 pt-10 transition-all duration-300 transform origin-top
                  ${hoveredNav === 'requests' ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'}
                `}
              >
                 <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden relative z-50">
                    <SimpleMenu data={REQUEST_DATA} onLinkClick={handleCloseDropdown} />
                 </div>
              </div>
            </div> */}

            {/* More */}
            <div
              className="relative group h-full"
              onMouseEnter={() => setHoveredNav("more")}
              onMouseLeave={() => setHoveredNav(null)}
            >
              <button
                className={`flex items-center hover:cursor-pointer gap-1.5 text-sm font-semibold tracking-widest transition-colors uppercase h-full ${isHomePage ? "text-gray-700 hover:text-cyan-600" : "text-white hover:text-cyan-400"}`}
              >
                More
                <ChevronDownIcon
                  className={`transition-transform duration-300 ${hoveredNav === "more" ? "rotate-180 text-cyan-600" : isHomePage ? "text-gray-400" : "text-gray-300"}`}
                />
              </button>
              <div
                className={`absolute top-full right-0 pt-10 transition-all duration-300 transform origin-top
                  ${hoveredNav === "more" ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-2 invisible"}
                `}
              >
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden relative z-50">
                  <SimpleMenu
                    data={MORE_DATA}
                    onLinkClick={handleCloseDropdown}
                  />
                </div>
              </div>
            </div>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 z-10">
            {/* Desktop User Button */}
            <Link
              href="/account"
              className={`hidden lg:flex w-9 h-9 hover:cursor-pointer rounded-full items-center justify-center transition-colors ${isHomePage ? "bg-gray-900 hover:bg-gray-800 text-white" : "bg-black hover:bg-gray-900 text-cyan-400"}`}
              aria-label="Account"
            >
              <UserIcon />
            </Link>

            {/* Cart Button - Visible on Mobile and Desktop */}
            <Link
              href="/cart"
              className={`relative w-9 h-9 border rounded-full flex items-center justify-center transition-colors group ${isHomePage ? "border-gray-300 text-gray-700 hover:bg-gray-50" : "border-white bg-white text-black hover:bg-gray-100"}`}
              aria-label="Cart"
            >
              <div className="group-hover:scale-105 transition-transform">
                <CartIcon />
              </div>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Mobile Hamburger */}
            <button
              className={`lg:hidden w-9 h-9 flex items-center justify-center transition-colors ${isHomePage ? "text-gray-800 hover:text-cyan-600" : "text-white hover:text-cyan-400"}`}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-white transition-transform duration-300 ease-in-out lg:hidden flex flex-col
          ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <Link href="/" onClick={handleMobileLinkClick}>
            <Image
              src="/assets/web-logo.png"
              alt="Nexera Logo"
              width={80}
              height={80}
            />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-full text-gray-800 hover:bg-gray-100"
          >
            <XIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-2">
          {/* Mobile Categories */}
          <div className="border-b border-gray-50 pb-2">
            <button
              onClick={() => toggleMobileItem("categories")}
              className="w-full flex items-center justify-between py-3 text-sm font-bold text-gray-900 uppercase tracking-wide"
            >
              Categories
              <ChevronDownIcon
                className={`transition-transform duration-300 ${expandedMobileItem === "categories" ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${expandedMobileItem === "categories" ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"}`}
            >
              {categoriesLoading ? (
                <div className="py-6 text-center">
                  <p className="text-sm text-gray-500">
                    Fetching categories...
                  </p>
                </div>
              ) : categoriesError ? (
                <div className="py-6 text-center">
                  <p className="text-sm text-red-500">
                    Failed to load categories
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4 py-2 pl-2">
                  {CATEGORIES_DATA.map((item, idx) => (
                    <Link
                      key={idx}
                      href={`/shop?category=${item.id}`}
                      onClick={handleMobileLinkClick}
                      className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg"
                    >
                      <div className="relative w-12 h-12 flex-shrink-0 rounded overflow-hidden bg-gray-100">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-700 block">
                          {item.title}
                        </span>
                        <span className="text-xs text-gray-500 mt-0.5">
                          {item.desc}
                        </span>
                      </div>
                    </Link>
                  ))}
                  <Link
                    href="/shop"
                    onClick={handleMobileLinkClick}
                    className="text-sm font-bold text-cyan-600 mt-4 uppercase tracking-wide flex items-center gap-2 p-2 hover:bg-cyan-50 rounded-lg"
                  >
                    <span>View All Categories</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Shop All Products - Now a simple link */}
          <div className="border-b border-gray-50 pb-2">
            <Link
              href="/shop"
              onClick={handleMobileLinkClick}
              className="w-full flex items-center justify-between py-3 text-sm font-bold text-gray-900 uppercase tracking-wide"
            >
              Shop All Products
            </Link>
          </div>

          {/* Mobile Requests */}
          <div className="border-b border-gray-50 pb-2">
            <button
              onClick={() => toggleMobileItem("requests")}
              className="w-full flex items-center justify-between py-3 text-sm font-bold text-gray-900 uppercase tracking-wide"
            >
              Requests
              <ChevronDownIcon
                className={`transition-transform duration-300 ${expandedMobileItem === "requests" ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${expandedMobileItem === "requests" ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
            >
              <div className="flex flex-col gap-3 py-2 pl-2">
                {REQUEST_DATA.map((item, idx) => (
                  <a
                    key={idx}
                    href="#"
                    onClick={handleMobileLinkClick}
                    className="text-sm text-gray-600 hover:text-cyan-600 hover:bg-cyan-50 p-2 rounded-lg transition-colors"
                  >
                    {item.title}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile More */}
          <div className="border-b border-gray-50 pb-2">
            <button
              onClick={() => toggleMobileItem("more")}
              className="w-full flex items-center justify-between py-3 text-sm font-bold text-gray-900 uppercase tracking-wide"
            >
              More
              <ChevronDownIcon
                className={`transition-transform duration-300 ${expandedMobileItem === "more" ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${expandedMobileItem === "more" ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
            >
              <div className="flex flex-col gap-3 py-2 pl-2">
                {MORE_DATA.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={handleMobileLinkClick}
                    className="text-sm text-gray-600 hover:text-cyan-600 hover:bg-cyan-50 p-2 rounded-lg transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Footer: Account */}
        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <Link
            href="/account"
            onClick={handleMobileLinkClick}
            className="flex items-center gap-3 text-gray-900 font-semibold hover:text-cyan-600 transition-colors"
          >
            <div className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center">
              <UserIcon />
            </div>
            <span>My Account</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;
