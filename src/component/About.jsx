import React from 'react'

const About = () => {
  return (
      <section  dir="ltr" className="pt-32 pb-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 md:px-12">

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 text-center mb-6">
            About Us
          </h2>

          {/* Motto */}
          <p className="text-center text-xl md:text-2xl italic text-green-700 mb-12">
            "Knowledge & Service"
          </p>

          <div className="md:flex md:gap-12 items-center">

            {/* Text Content */}
            <div className="md:w-1/2 mb-8 md:mb-0 text-left">
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                Darus-Salam Arabic & Islamic Centre is an educational institution dedicated to preparing righteous generations by combining authentic Sharia education with academic excellence.
              </p>

              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                Our vision is to create a distinguished educational environment where students grow spiritually, intellectually, and socially within the framework of firm Islamic values.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed">
                We offer diverse programs including Holy Quran memorization, Arabic language studies, and various academic subjects, while instilling Islamic ethics in all aspects of the educational process.
              </p>
            </div>

            {/* Image */}
            <div className="md:w-1/2 flex justify-center">
              <img 
                src="https://images.unsplash.com/photo-1662686439618-12cfd337c067?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fEFyYWJpYyUyMHN0dWRlbnQlMjBsZWFybmluZ3xlbnwwfHwwfHx8MA%3D%3D" 
                alt="Students learning"
                className="rounded-xl shadow-lg object-cover w-full max-w-md"
              />
            </div>

          </div>
        </div>
      </section>
  );
};

export default About