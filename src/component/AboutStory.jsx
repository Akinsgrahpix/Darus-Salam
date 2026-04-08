import React from "react";

const AboutStory = () => {
  return (
    <section dir="ltr" className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        {/* Image Section - Now on the left for LTR flow */}
        <div className="md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1576765607924-3b5c0c3c4e89?q=80&w=2070"
            alt="Students learning in classroom"
            className="rounded-2xl shadow-xl object-cover w-full h-450px transform hover:scale-[1.02] transition-transform duration-500"
          />
        </div>

        {/* Content Section - Text now flows from the left */}
        <div className="md:w-1/2 text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-6">
            Our Story
          </h2>
          
          <p className="text-gray-700 mb-4 text-lg leading-relaxed">
            Darus-Salam was founded to provide a balanced education combining quality Islamic teachings with a modern academic curriculum. Our aim is to nurture the next generation with knowledge, character, and faith.
          </p>
          
          <p className="text-gray-700 mb-4 text-lg leading-relaxed">
            Over the years, we have built a community where students grow intellectually, morally, and spiritually, guided by experienced educators and a supportive environment.
          </p>
          
          <p className="text-gray-700 text-lg leading-relaxed">
            At Darus-Salam, we believe that education is not just about learning facts, but about shaping responsible, compassionate, and confident individuals ready to make a positive impact in the world.
          </p>

          <div className="mt-8">
             <a 
               href="#contact" 
               className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition duration-300"
             >
               Join Our Journey
             </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutStory;