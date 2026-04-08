import React from "react";
// Importing professional icons from Lucide
import { BookOpen, Languages, GraduationCap, Moon } from "lucide-react";

const programsData = [
  {
    title: "Holy Quran & Tajweed",
    description: "Integrated circles for reciting and memorizing the Holy Quran according to the correct rules of Tajweed.",
    icon: <BookOpen className="w-8 h-8 text-green-700" />,
  },
  {
    title: "Arabic Language",
    description: "Interactive lessons in reading, writing, and speaking with fluency and mastery.",
    icon: <Languages className="w-8 h-8 text-green-700" />,
  },
  {
    title: "Academic Subjects",
    description: "A strong foundation in Mathematics, Science, and English while maintaining Islamic values.",
    icon: <GraduationCap className="w-8 h-8 text-green-700" />,
  },
  {
    title: "Islamic Studies",
    description: "Deep understanding of Fiqh, Hadith, and Islamic ethics to apply them in daily life.",
    icon: <Moon className="w-8 h-8 text-green-700" />,
  },
];

const Programs = () => {
  return (
    <section dir="ltr" className="pt-32 pb-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
        
        <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
          Our Programs
        </h2>

        <p className="text-green-700 text-lg md:text-xl mb-12">
          We offer a balanced curriculum that combines Islamic excellence and academic superiority
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {programsData.map((program, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon Container with styling */}
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
                {program.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3 text-green-900">
                {program.title}
              </h3>

              <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                {program.description}
              </p>

              <button className="mt-auto bg-green-700 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-green-800 transition shadow-md">
                Learn More
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Programs;