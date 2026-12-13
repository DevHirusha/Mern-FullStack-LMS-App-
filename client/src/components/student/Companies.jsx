import React from "react";
import { assets } from "../../assets/assets";

const Companies = () => {
  return (
    <section className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-16">

      <p className="text-center text-xl md:text-2xl font-medium text-gray-500">
        Trusted by learners from
      </p>

      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-8 md:mt-10">

        <img src={assets.adobe_logo} alt="Adobe" className="w-20 md:w-28 object-contain" />

        <img src={assets.microsoft_logo} alt="Microsoft" className="w-20 md:w-28 object-contain" />

        <img src={assets.walmart_logo} alt="Walmart" className="w-20 md:w-28 object-contain" />

        <img src={assets.accenture_logo} alt="Accenture" className="w-20 md:w-28 object-contain" />

        <img src={assets.paypal_logo} alt="PayPal" className="w-20 md:w-28 object-contain" />

      </div>
    </section>
  );
};

export default Companies;