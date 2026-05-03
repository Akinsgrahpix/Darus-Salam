import React, { useState } from "react";
import { 
  BookOpen, Languages, GraduationCap, Moon, 
  X, CheckCircle2, ChevronRight 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const programsData = [
  {
    title: "Holy Quran & Tajweed",
    description: "Integrated circles for reciting and memorizing the Holy Quran according to the correct rules of Tajweed.",
    icon: <BookOpen className="w-8 h-8 text-green-700" />,
    details: [
      "Makharij (Articulation points) mastery",
      "Hifz (Memorization) tracks for all levels",
      "Ijazah certification pathways",
      "Tafsir (Explanation) of selected Surahs"
    ]
  },
  {
    title: "Arabic Language",
    description: "Interactive lessons in reading, writing, and speaking with fluency and mastery.",
    icon: <Languages className="w-8 h-8 text-green-700" />,
    details: [
      "Modern Standard Arabic (MSA) focus",
      "Conversational fluency workshops",
      "Nahw (Grammar) & Sarf (Morphology)",
      "Business and Classical Arabic tracks"
    ]
  },
  {
    title: "Academic Subjects",
    description: "A strong foundation in Mathematics, Science, and English while maintaining Islamic values.",
    icon: <GraduationCap className="w-8 h-8 text-green-700" />,
    details: [
      "WAEC & NECO standard curriculum",
      "STEM-focused learning modules",
      "Critical thinking & Creative writing",
      "ICT and Digital Literacy training"
    ]
  },
  {
    title: "Islamic Studies",
    description: "Deep understanding of Fiqh, Hadith, and Islamic ethics to apply them in daily life.",
    icon: <Moon className="w-8 h-8 text-green-700" />,
    details: [
      "Fiqh of Worship (Ibadat)",
      "Study of the 40 Hadith of Nawawi",
      "Seerah (Life of Prophet Muhammad SAW)",
      "Adab and Akhlaq (Character building)"
    ]
  }
];

const Programs = () => {
  const [selectedProgram, setSelectedProgram] = useState(null);

  // Helper to prevent scrolling when modal is open
  const toggleScroll = (isOpen) => {
    if (typeof window !== 'undefined') {
      document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    }
  };

  const handleOpen = (program) => {
    setSelectedProgram(program);
    toggleScroll(true);
  };

  const handleClose = () => {
    setSelectedProgram(null);
    toggleScroll(false);
  };

  return (
    <section dir="ltr" className="pt-32 pb-16 bg-gray-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-100/50 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-green-900 mb-4 uppercase tracking-tight"
        >
          Our Programs
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
          className="text-green-700 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium"
        >
          We offer a balanced curriculum that combines Islamic excellence and academic superiority.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {programsData.map((program, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] shadow-xl p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-green-100 group"
            >
              <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                {program.icon}
              </div>

              <h3 className="text-xl font-bold mb-3 text-green-900">
                {program.title}
              </h3>

              <p className="text-gray-500 mb-6 leading-relaxed text-sm font-medium">
                {program.description}
              </p>

              <button 
                onClick={() => handleOpen(program)}
                className="mt-auto flex items-center gap-2 bg-green-700 text-white px-8 py-3 rounded-full text-xs font-medium uppercase tracking-widest hover:bg-green-800 transition-all shadow-lg hover:shadow-green-200 active:scale-95"
              >
                Learn More
                <ChevronRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Section */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="absolute inset-0 bg-green-950/40 backdrop-blur-md"
            />
            
            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative overflow-hidden z-20"
            >
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-30"
              >
                <X size={20} className="text-gray-400" />
              </button>

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                    {selectedProgram.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-green-900 leading-tight uppercase tracking-tight">
                      {selectedProgram.title}
                    </h3>
                    <p className="text-[#DAA520] text-[10px] font-black uppercase tracking-[0.2em]">Curriculum Highlights</p>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-8 leading-relaxed font-medium">
                  At Darussalam, our {selectedProgram.title} program is designed to provide depth and practical application.
                </p>

                <div className="space-y-4 mb-10">
                  {selectedProgram.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-green-600 mt-0.5 shrink-0" />
                      <span className="text-gray-700 font-bold text-sm uppercase tracking-tight">{detail}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={handleClose}
                  className="w-full bg-green-700 text-white py-4 rounded-2xl font-medium text-[10px] tracking-[0.3em] uppercase shadow-xl hover:bg-green-800 transition-all"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Programs;