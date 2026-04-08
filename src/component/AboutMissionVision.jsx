import React from "react";
import { Target, Eye, ShieldCheck } from "lucide-react";

const AboutMissionVision = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Mission Card */}
          <div className="p-8 rounded-2xl bg-green-50 border border-green-100 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-6">
              <Target className="text-white w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-green-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed italic">
              "To provide a comprehensive educational experience that empowers students with authentic Islamic knowledge and high academic standards, fostering a generation that is spiritually grounded and intellectually capable."
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-8 rounded-2xl bg-yellow-50 border border-yellow-100 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-6">
              <Eye className="text-white w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-green-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed italic">
              "To be a leading center of excellence where Islamic values and modern education meet, producing leaders who contribute positively to the global community while staying true to their faith."
            </p>
          </div>

        </div>

        {/* Optional: Core Values Strip */}
        <div className="mt-16 pt-12 border-t border-gray-100">
          <h4 className="text-center text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">
            Our Core Values
          </h4>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {['Integrity', 'Excellence', 'Spirituality', 'Community'].map((value) => (
              <div key={value} className="flex items-center gap-2 text-green-800 font-semibold">
                <ShieldCheck className="w-5 h-5 text-yellow-500" />
                {value}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMissionVision;