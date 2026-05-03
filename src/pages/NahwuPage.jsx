import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, PenTool, Hash, GitBranch, ArrowLeft, Layers } from "lucide-react";

const NahwuPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const curriculumSteps = [
    {
      title: "Introduction to Al-Ajrumiyyah",
      desc: "Starting with the most foundational text in Arabic grammar to understand the pillars of speech.",
      icon: <BookOpen size={24} />,
    },
    {
      title: "The Signs of I'rab",
      desc: "Learning the markers of Raf', Nasb, Khafd, and Jazm and how they change word endings.",
      icon: <Hash size={24} />,
    },
    {
      title: "Nominal & Verbal Sentences",
      desc: "Breaking down the Mubtada, Khabar, Fi'l, and Fa'il to build perfect Arabic sentences.",
      icon: <Layers size={24} />,
    },
    {
      title: "Particles & Mawasi",
      desc: "Mastering the role of prepositions and particles that influence the meaning of the text.",
      icon: <GitBranch size={24} />,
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
          {/* Decorative Pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 italic">Nahwu (Grammar)</h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Master the science of sentence structure. Nahwu is the compass that 
              guides you through the ocean of Arabic meanings, ensuring precision 
              in your speech and understanding of the Quran.
            </p>
          </div>
        </div>

        {/* Curriculum Grid */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-3">
             <PenTool className="text-green-700" /> Learning Path
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {curriculumSteps.map((step, idx) => (
              <div key={idx} className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-green-700 shadow-sm mb-6 group-hover:bg-green-700 group-hover:text-white transition-colors">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* The Teacher's Note Section */}
        <div className="mt-24 p-10 md:p-16 rounded-[3rem] bg-yellow-50 border-2 border-yellow-100 relative">
           <div className="max-w-3xl">
              <h3 className="text-2xl font-bold text-yellow-800 mb-4 italic italic">"Knowledge is a lock, and Grammar is its key."</h3>
              <p className="text-lg text-yellow-900 opacity-80 italic">
                At Darus-Salam, we don't just teach you to memorize rules. We teach you to 
                see the logic of the language, helping you unlock the treasures of Arabic 
                literature and the Divine Revelation.
              </p>
           </div>
        </div>

        {/* Enrollment CTA */}
        <div className="mt-24 text-center">
          <Link 
            to="/join-us" 
            className="bg-green-700 text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-green-800 transition shadow-2xl inline-block"
          >
            Enroll in Nahwu Classes
          </Link>
          <p className="mt-6 text-gray-500">Professional Arabic Grammar training in Ibadan, Nigeria.</p>
        </div>

      </div>
    </div>
  );
};

export default NahwuPage;