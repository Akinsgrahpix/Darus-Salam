import React from "react";
import { BookOpen, Monitor, Users, Sparkles } from "lucide-react";

const AboutApproach = () => {
  const methods = [
    {
      title: "Traditional Sanad",
      desc: "Classical teaching methods focusing on Quranic memorization and Tajweed with expert supervision.",
      icon: <BookOpen className="w-6 h-6 text-[#556B2F]" />,
    },
    {
      title: "Modern Integration",
      desc: "Using digital tools and AI-driven insights to enhance Arabic language acquisition and student progress.",
      icon: <Monitor className="w-6 h-6 text-blue-600" />,
    },
    {
      title: "Holistic Mentorship",
      desc: "Focusing on faith, character, and leadership to nurture righteous generations.",
      icon: <Users className="w-6 h-6 text-yellow-600" />,
    },
    {
      title: "Excellence (Ihsan)",
      desc: "Maintaining the highest academic standards in both Sharia and secular knowledge.",
      icon: <Sparkles className="w-6 h-6 text-purple-600" />,
    },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side - Graphic Designer Touch */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-gray-50 transform -rotate-2 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1984" 
                alt="Our Educational Approach" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl -z-0"></div>
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#556B2F]/10 rounded-full blur-3xl -z-0"></div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              A Balanced Approach to <span className="text-[#556B2F]">Knowledge & Service</span>
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Our methodology at Darus-Salam Arabic & Islamic Centre ensures that students are not only 
              spiritually grounded but also academically prepared for the modern world.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {methods.map((item, index) => (
                <div key={index} className="group">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="p-3 bg-gray-50 rounded-2xl group-hover:bg-white group-hover:shadow-lg transition-all">
                      {item.icon}
                    </div>
                    <h4 className="font-bold text-gray-800">{item.title}</h4>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutApproach;