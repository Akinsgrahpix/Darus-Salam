import React from "react";

const AboutHero = () => {
  window.scrollTo(0, 0); 
  return (
    <section className="relative h-[60vh] flex items-center justify-center text-center text-white overflow-hidden">
      
     
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=80"
          alt="Students learning in classroom"
          className="w-full h-full object-cover"
        />
      
        <div className="absolute inset-0 bg-green-900/75"></div>
      </div>

    
      <div className="relative z-10 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Darussalam School
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200">
          Nurturing Knowledge, Building Character, and Inspiring Excellence 
          through Quality Islamic and Western Education.
        </p>
      </div>

    </section>
  );
};

export default AboutHero;