import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Languages, MessageSquare, PenTool, Headphones, ArrowLeft, Globe } from "lucide-react";

const ArabicLanguagePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const modules = [
    {
      title: "Reading & Literacy",
      desc: "Moving from basic letter recognition to fluently reading classical and modern texts.",
      icon: <Languages className="text-blue-600" />,
      color: "bg-blue-50"
    },
    {
      title: "Conversational Fluency",
      desc: "Interactive speaking sessions to build confidence in daily communication and academic discourse.",
      icon: <MessageSquare className="text-green-700" />,
      color: "bg-green-50"
    },
    {
      title: "Written Composition",
      desc: "Mastering Arabic script (Imla) and learning to draft essays, letters, and formal documents.",
      icon: <PenTool className="text-purple-600" />,
      color: "bg-purple-50"
    },
    {
      title: "Auditory Comprehension",
      desc: "Developing the ear to understand various dialects and formal Fusha through digital media and lectures.",
      icon: <Headphones className="text-orange-600" />,
      color: "bg-orange-50"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Navigation */}
        <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-green-700 mb-10 transition font-medium">
          <ArrowLeft size={20} /> Back to Home
        </Link>

        {/* Hero Section */}
        <div className="bg-green-700 rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden shadow-2xl">
          <Globe className="absolute -right-10 -bottom-10 w-64 h-64 opacity-10" />
          
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Arabic Language</h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Unlock the key to Islamic heritage and global communication. Our interactive 
              lessons focus on fluency, mastery, and the deep beauty of the Arabic tongue.
            </p>
          </div>
        </div>

        {/* Learning Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {modules.map((module, idx) => (
            <div key={idx} className={`${module.color} p-8 rounded-[2.5rem] border border-white shadow-sm hover:shadow-md transition-all`}>
              <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                {module.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{module.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{module.desc}</p>
            </div>
          ))}
        </div>

        {/* Deep Dive Section */}
        <div className="mt-24 bg-gray-50 rounded-[3rem] p-8 md:p-16 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">A Comprehensive Approach</h2>
              <ul className="space-y-4">
                {[
                  "Vocabulary building through thematic units",
                  "Integration of AI tools for pronunciation tracking",
                  "Focus on both Classical (Fusha) and Modern Standard Arabic",
                  "Cultural immersion projects and role-playing"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 bg-green-700 rounded-full p-1 text-white">
                      <ArrowLeft size={12} className="rotate-180" />
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
               <div className="h-40 bg-white rounded-3xl shadow-sm flex items-center justify-center font-bold text-blue-900">Level 1: Basic</div>
               <div className="h-40 bg-white rounded-3xl shadow-sm flex items-center justify-center font-bold text-green-700 translate-y-6">Level 2: Intermediate</div>
               <div className="h-40 bg-white rounded-3xl shadow-sm flex items-center justify-center font-bold text-purple-900">Level 3: Advanced</div>
               <div className="h-40 bg-white rounded-3xl shadow-sm flex items-center justify-center font-bold text-orange-900 translate-y-6">Level 4: Mastery</div>
            </div>
          </div>
        </div>

        {/* Enrollment CTA */}
        <div className="mt-24 text-center">
          <Link 
            to="/join-us" 
            className="bg-green-700 text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-green-800 transition shadow-2xl inline-block"
          >
            Start Your Arabic Journey
          </Link>
          <p className="mt-6 text-gray-400">Join a community of learners in Ibadan dedicated to linguistic excellence.</p>
        </div>

      </div>
    </div>
  );
};

export default ArabicLanguagePage;