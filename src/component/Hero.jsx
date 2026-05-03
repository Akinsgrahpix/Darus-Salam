import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom"; // Added missing import

const slides = [
  {
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070",
    title: "Darus-Salam Arabic & Islamic Centre",
    subtitle: "Knowledge & Service",
    description: "Building righteous generations through authentic Sharia knowledge and moral excellence.",
  },
  {
    image: "https://images.unsplash.com/photo-1576765607924-3b5c0c3c4e89?q=80&w=2070",
    title: "Excellence in Quran & Tajweed",
    subtitle: "Learn with Expert Supervision",
    description: "Organized programs for Quran memorization and Tajweed taught by qualified instructors.",
  },
  {
    image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=2070",
    title: "Preparing the Next Generation",
    subtitle: "Faith • Character • Leadership",
    description: "Nurturing our students academically and spiritually to build a bright future, by the will of Allah.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [welcomeMode, setWelcomeMode] = useState(false);

  // Correct way to handle scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (welcomeMode) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [welcomeMode]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section
      dir="ltr"
      className="relative min-h-screen flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background Section */}
      <div className="absolute inset-0 z-0">
        {!welcomeMode ? (
          slides.map((slide, index) => (
            <img
              key={index}
              src={slide.image}
              alt="Islamic Centre"
              className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
                index === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        ) : (
          <div className="absolute w-full h-full bg-gradient-to-br from-[#556B2F] via-black to-black"></div>
        )}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content Section */}
      <div className="relative z-10 text-center px-6 max-w-4xl transition-all duration-700">
        {!welcomeMode ? (
          <>
            <p className="text-2xl md:text-3xl font-semibold text-yellow-400 mb-2">
              Darus-Salam Arabic & Islamic Centre
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {slides[current].title}
            </h1>
            <p className="text-xl md:text-2xl italic mb-4">
              {slides[current].subtitle}
            </p>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              {slides[current].description}
            </p>
          </>
        ) : (
          <div className="animate-fadeIn">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-yellow-400 animate-pulse">
              Welcome to Darus-Salam!
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              We are delighted to have you join our educational community.
              Your journey toward knowledge and wisdom begins here.
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          {welcomeMode ? (
            <button
              onClick={() => setWelcomeMode(false)}
              className="bg-yellow-400 text-black px-10 py-3 rounded-full font-bold hover:bg-yellow-500 transition duration-300 shadow-lg hover:scale-105"
            >
              Back to Home
            </button>
          ) : (
            <Link
              to="/apply"
              className="bg-yellow-400 text-black px-10 py-3 rounded-full font-bold hover:bg-yellow-500 transition duration-300 shadow-lg hover:scale-105"
            >
              Apply Now
            </Link>
          )}

          {!welcomeMode && (
           <Link to="/learn-more"
          
              className="border border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-green-900 transition duration-300"
            >
              Learn More
            </Link>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      {!welcomeMode && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-full hover:bg-white/40 transition"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-full hover:bg-white/40 transition"
          >
            <ChevronRight size={28} />
          </button>

          <div className="absolute bottom-8 flex gap-3">
            {slides.map((_, index) => (
              <div
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full cursor-pointer transition ${
                  index === current ? "bg-yellow-400 scale-125" : "bg-white/50"
                }`}
              ></div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default Hero;