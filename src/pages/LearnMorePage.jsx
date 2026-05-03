import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Users, Award, Heart, ArrowLeft } from "lucide-react";

const LearnMorePage = () => {
  // Ensure we start at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { icon: <Users className="text-yellow-500" />, label: "Students", value: "500+" },
    { icon: <BookOpen className="text-yellow-500" />, label: "Courses", value: "15+" },
    { icon: <Award className="text-yellow-500" />, label: "Graduates", value: "200+" },
    { icon: <Heart className="text-yellow-500" />, label: "Years Experience", value: "10+" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 py-4 px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-[#556B2F] font-bold text-xl">
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </Link>
        <Link 
          to="/Join-Us" 
          className="bg-[#556B2F] text-white px-6 py-2 rounded-full font-semibold hover:bg-green-800 transition"
        >
          Join Us
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-[#556B2F] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Vision & Mission</h1>
          <p className="text-xl opacity-90 leading-relaxed">
            Darus-Salam Arabic & Islamic Centre is dedicated to nurturing souls through 
            authentic knowledge, fostering a community built on the pillars of faith, 
            character, and academic excellence.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 -mt-10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition">
              <div className="flex justify-center mb-3">{stat.icon}</div>
              <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#556B2F] mb-6">About the Centre</h2>
          <div className="space-y-4 text-lg leading-relaxed text-gray-600">
            <p>
              Founded with the goal of preserving Islamic heritage in the modern world, 
              our centre provides a balanced curriculum that merges traditional 
              Arabic studies with contemporary educational standards.
            </p>
            <p>
              We believe that education is not just about information, but transformation. 
              Our instructors are carefully selected for their expertise in Quranic sciences, 
              Hadith, and the Arabic language.
            </p>
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-xl rotate-2 hover:rotate-0 transition-transform duration-500">
          <img 
            src="https://images.unsplash.com/photo-1591604021695-0c69b7c05981?q=80&w=2070" 
            alt="Learning Environment" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose Darus-Salam?</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mt-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-[#556B2F]">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold">Authentic Knowledge</h3>
              <p className="text-gray-600">Curriculums based on classical texts and recognized scholarly approaches.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-700">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold">Community Driven</h3>
              <p className="text-gray-600">A supportive environment where students grow together as a family.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold">Moral Excellence</h3>
              <p className="text-gray-600">Focusing on 'Adab' (etiquette) alongside academic achievements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-8">Ready to start your journey?</h2>
        <Link 
          to="/apply" 
          className="inline-block bg-yellow-400 text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-500 transition shadow-lg hover:scale-105"
        >
          Enroll Now
        </Link>
      </section>
    </div>
  );
};

export default LearnMorePage;