"use client";

import React from "react";
import Image from "next/image";

const AuthLayout = ({ children }) => {
  return (
    <section className="w-full bg-white">
      <div className="flex w-full min-h-screen">

        {/* Left Side - Image scrolls with content */}
        <div className="hidden lg:block lg:w-1/2">
          <div className="relative w-full h-full min-h-screen">
            <Image
              src="/assets/login-logo.webp"
              alt="Login Visual"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="w-full lg:w-1/2">
          <div className="min-h-screen px-6 sm:px-12 lg:px-16 py-10">
            {children}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AuthLayout;
