import React from "react";
import { Users, GraduationCap, Calendar, BookCheck } from "lucide-react";

const AboutStats = () => {
  const stats = [
    {
      id: 1,
      label: "Active Students",
      value: "500+",
      icon: <Users className="w-6 h-6" />,
      color: "bg-green-100 text-[#556B2F]",
    },
    {
      id: 2,
      label: "Graduated Scholars",
      value: "200+",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      id: 3,
      label: "Years of Excellence",
      value: "30+",
      icon: <Calendar className="w-6 h-6" />,
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: 4,
      label: "Specialized Courses",
      value: "15+",
      icon: <BookCheck className="w-6 h-6" />,
      color: "bg-purple-100 text-purple-700",
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Grid Container */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="group p-8 rounded-3xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-2xl hover:shadow-green-900/5 transition-all duration-500 text-center"
            >
              {/* Icon Circle */}
              <div
                className={`w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${stat.color}`}
              >
                {stat.icon}
              </div>

              {/* Number/Value */}
              <h3 className="text-4xl font-bold text-gray-900 mb-1 tracking-tight">
                {stat.value}
              </h3>

              {/* Label */}
              <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Local Context Sub-text */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 italic text-sm">
            Providing authentic Sharia knowledge and moral excellence in the heart of Daru-Salaam, Ibadan.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutStats;