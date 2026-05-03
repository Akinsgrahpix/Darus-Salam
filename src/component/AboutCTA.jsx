import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap } from "lucide-react";

const AboutCTA = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto relative overflow-hidden bg-[#556B2F] rounded-[3rem] p-10 md:p-20 text-center shadow-2xl shadow-green-900/20">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-400 rounded-2xl mb-8 transform rotate-12">
            <GraduationCap className="text-black w-8 h-8" />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Begin Your Journey of <br />
            <span className="text-yellow-400 italic">Faith & Excellence?</span>
          </h2>

          <p className="text-green-50 text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90">
            Join the Darus-Salam community in Ibadan today. Whether you are seeking 
            Quranic mastery or moral leadership, our doors are open for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/join-us"
              className="bg-yellow-400 text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-500 transition shadow-lg flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
            >
              Apply to Join Us <ArrowRight size={20} />
            </Link>
            
            <a
              href="https://wa.me/234XXXXXXXXXX" // Replace with your actual WhatsApp link
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition flex items-center justify-center"
            >
              Contact via WhatsApp
            </a>
          </div>
          
          <p className="mt-8 text-green-100/60 text-sm font-medium tracking-wide uppercase">
            Limited Slots Available for the 2026 Academic Session
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;