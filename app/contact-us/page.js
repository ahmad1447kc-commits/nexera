import React from "react";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import MapSection from "@/components/contact/MapSection";
import FAQSection from "@/components/contact/FAQSection";

const Page = () => {
  return (
    <main className="min-h-screen bg-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">

        {/* Header */}
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 pb-14 border-b border-slate-100">
          <h1 className="text-4xl lg:text-5xl font-bold  text-slate-900 tracking-tight">
            Contact Us
          </h1>
          <p className="max-w-md text-slate-500 text-sm leading-relaxed lg:text-left">
            We're here to help you on your journey. If you have questions about our
            latest peptide blends, need assistance with a recent order, or want to
            learn more about our quality standards, feel free to reach out. Our
            dedicated support team aims to respond within 24 hours — because your
            peace of mind is our priority.
          </p>
        </header>

        {/* Form & Info */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-16">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          <div className="lg:sticky lg:top-28 h-fit">
            <ContactInfo />
          </div>
        </section>

      </div>

      {/* Map & FAQ */}
      <section className="mt-24">
        <MapSection />
      </section>

      <section className="mt-24">
        <FAQSection />
      </section>
    </main>
  );
};

export default Page;
