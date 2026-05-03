import React from "react";
import { Heart, ShieldCheck, Lightbulb } from "lucide-react";

const AboutValues = () => {
  const values = [
    {
      title: "Authentic Knowledge",
      description: "Rooted in the Quran and Sunnah, we provide Sharia education with moral excellence and expert supervision.",
      icon: <ShieldCheck className="w-8 h-8" />,
      bgColor: "bg-green-50",
      iconColor: "text-[#556B2F]",
    },
    {
      title: "Moral Excellence",
      description: "Building righteous generations by nurturing faith and character in every student we teach.",
      icon: <Heart className="w-8 h-8" />,
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-700",
    },
    {
      title: "Future Leadership",
      description: "Preparing the next generation academically and spiritually to lead a bright future by the will of Allah.",
      icon: <Lightbulb className="w-8 h-8" />,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-700",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Core Values
          </h2>
          <div className="w-24 h-1.5 bg-yellow-400 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            At Darus-Salam, our foundation is built on principles that guide our students 
            toward success in this world and the Hereafter.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`${value.bgColor} ${value.iconColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-8`}>
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutValues;