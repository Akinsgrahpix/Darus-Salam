import React from "react";
import { Star, Quote, CheckCircle } from "lucide-react";

const AboutTestimonials = () => {
  const testimonials = [
    {
      name: "Sister Amina",
      role: "Parent of 2 Students",
      content: "The Tajweed classes are exceptional. I've seen a massive improvement in my children's recitation and their love for the Quran since joining Darus-Salam.",
      rating: 5,
    },
    {
      name: "Brother Ibrahim",
      role: "Full-Time Student Parent",
      content: "What sets this centre apart is the focus on Adab (etiquette). My son is not just learning Arabic; he is learning how to be a righteous young man.",
      rating: 5,
    },
    {
      name: "Alhaji Kareem",
      role: "Community Member",
      content: "A beacon of light in Ibadan. The integration of modern standards with traditional Sharia knowledge is exactly what our generation needs.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Voices of Our Community</h2>
          <div className="w-20 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-xl mx-auto">
            Hear from the parents and students who have experienced our commitment to knowledge and service first-hand.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative hover:shadow-xl transition-all duration-300 group"
            >
              {/* Quote Icon Decoration */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-black p-3 rounded-2xl shadow-lg transform group-hover:rotate-12 transition-transform">
                <Quote size={20} fill="currentColor" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 leading-relaxed italic mb-8">
                "{t.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 border-t pt-6 border-gray-50">
                <div className="w-12 h-12 bg-[#556B2F] rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 flex items-center gap-1">
                    {t.name} <CheckCircle size={14} className="text-blue-500" />
                  </h4>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonials;