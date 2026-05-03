import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Mic, CheckCircle, ArrowLeft, Star } from "lucide-react";

const QuranTajweed = () => {
  // Ensure the page starts at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const curriculum = [
    {
      level: "Foundation",
      title: "Qaida Noorania",
      description: "Mastering the Arabic alphabet, phonetics, and correct pronunciation (Makharij).",
    },
    {
      level: "Intermediate",
      title: "Tajweed Rules",
      description: "Deep study of Nun Sakinah, Meem Sakinah, and the rules of Madd and Ghunnah.",
    },
    {
      level: "Advanced",
      title: "Hifz & Revision",
      description: "Structured memorization paths for Juz Amma and beyond with focused revision (Muraja'ah).",
    },
    {
      level: "Professional",
      title: "Tuhfat al-Atfal",
      description: "Memorization and explanation of the classical poem on Tajweed rules.",
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Navigation */}
        <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-[#556B2F] mb-10 transition font-medium">
          <ArrowLeft size={20} /> Back to Home
        </Link>

        {/* Hero Section */}
        <div className="bg-[#556B2F] rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden shadow-2xl">
          {/* Decorative Background Icon */}
          <BookOpen className="absolute -right-10 -bottom-10 w-64 h-64 opacity-10 rotate-12" />
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Star size={16} className="text-yellow-400" /> 
              <span>AUTHENTIC KNOWLEDGE</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Holy Quran & Tajweed</h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Experience the beauty of the Quran through integrated circles designed for 
              perfecting recitation and memorization according to the correct rules of Tajweed.
            </p>
          </div>
        </div>

        {/* Features / Why This Course */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-[#556B2F] mb-6">
              <Mic size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Audio Correction</h3>
            <p className="text-gray-600">Personalized feedback on your recitation to ensure every letter is pronounced correctly.</p>
          </div>
          <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center text-yellow-700 mb-6">
              <CheckCircle size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Makharij Mastery</h3>
            <p className="text-gray-600">Focusing on the points of articulation for each letter as taught by classical scholars.</p>
          </div>
          <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700 mb-6">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Hifz Tracking</h3>
            <p className="text-gray-600">Digital and physical progress tracking to help you reach your memorization goals.</p>
          </div>
        </div>

        {/* The Curriculum Grid */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Program Curriculum</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mt-4"></div>
          </div>

          <div className="grid gap-6">
            {curriculum.map((item, index) => (
              <div key={index} className="flex flex-col md:flex-row items-center gap-8 p-8 bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="bg-[#556B2F] text-white w-full md:w-32 py-2 rounded-xl text-center font-bold text-sm uppercase tracking-widest">
                  {item.level}
                </div>
                <div className="flex-1">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-24 text-center">
          <Link 
            to="/join-us" 
            className="bg-yellow-400 text-black px-12 py-5 rounded-2xl font-bold text-xl hover:bg-yellow-500 transition shadow-2xl inline-block"
          >
            Enroll in Quran Classes
          </Link>
          <p className="mt-6 text-gray-500">Available for Children, Adults, and Weekend Programs in Ibadan.</p>
        </div>

      </div>
    </div>
  );
};

export default QuranTajweed;