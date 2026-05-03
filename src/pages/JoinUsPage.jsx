import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, User, Book, MapPin, Send, ArrowLeft, Search, X, Check } from "lucide-react";

const JoinUsPage = () => {
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    program: "Full-Time",
    experience: "",
    address: "",
    phone: "",
  });

  // Comprehensive Subject List
  const allAvailableSubjects = [
    "Hifz Quran", "Nahwu (Grammar)", "Sarf (Morphology)", 
    "Tajweed", "Fiqh", "Hadith", "Aqeedah", 
    "Arabic Conversation", "Islamic History", "Tafsir"
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredSubjects = allAvailableSubjects.filter(subject =>
    subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSubject = (subject) => {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(selectedSubjects.filter(s => s !== subject));
    } else {
      setSelectedSubjects([...selectedSubjects, subject]);
    }
  };

  const selectAll = () => {
    if (selectedSubjects.length === allAvailableSubjects.length) {
      setSelectedSubjects([]);
    } else {
      setSelectedSubjects([...allAvailableSubjects]);
    }
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Application Sent! Selected Subjects: ${selectedSubjects.join(", ")}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6 font-sans">
      {/* Back Button */}
      <div className="w-full max-w-2xl mb-8">
        <Link to="/" className="flex items-center gap-2 text-green-700 font-bold hover:text-green-800 transition">
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100">
        {/* Progress Header - Updated to Green-700 */}
        <div className="bg-green-700 p-8 text-white text-center">
          <h1 className="text-3xl font-black mb-2 tracking-tight uppercase">Student Enrollment</h1>
          <p className="opacity-80 text-sm font-medium">Join the Darus-Salaam community in Ibadan</p>
          
          <div className="flex justify-between mt-10 relative px-4">
            {[1, 2, 3].map((i) => (
              <div 
                key={i}
                className={`z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 font-bold transition-all duration-500 ${
                  step >= i ? "bg-yellow-400 border-yellow-500 text-black scale-110" : "bg-green-700 border-green-600 text-white/50"
                }`}
              >
                {step > i ? <Check size={20} /> : i}
              </div>
            ))}
            <div className="absolute top-6 left-0 w-full h-1 bg-white/10 -z-0"></div>
            <div 
              className="absolute top-6 left-0 h-1 bg-yellow-400 transition-all duration-500 -z-0" 
              style={{ width: `${(step - 1) * 50}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-10">
          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div className="animate-fadeIn space-y-6">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-gray-800 uppercase tracking-tight">
                <User className="text-green-700" /> Personal Details
              </h2>
              <div className="space-y-4">
                <div className="group">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full p-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-green-700 outline-none transition-all"
                    placeholder="Enter your full name"
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Age</label>
                  <input 
                    type="number" 
                    required
                    className="w-full p-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-green-700 outline-none transition-all"
                    placeholder="E.g. 20"
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Searchable Subject Selection */}
          {step === 2 && (
            <div className="animate-fadeIn space-y-6">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-gray-800 uppercase tracking-tight">
                <Book className="text-green-700" /> Subject Selection
              </h2>
              
              <div className="space-y-4">
                {/* Search Bar */}
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-700 transition-colors" size={20} />
                  <input 
                    type="text"
                    placeholder="Search for a subject (e.g. Nahwu)..."
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-green-700 outline-none transition-all shadow-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Subject List */}
                <div className="max-h-60 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                  {filteredSubjects.length > 0 ? (
                    filteredSubjects.map((subject) => (
                      <div 
                        key={subject}
                        onClick={() => toggleSubject(subject)}
                        className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border-2 transition-all ${
                          selectedSubjects.includes(subject)
                            ? "border-green-700 bg-green-50 text-green-800"
                            : "border-transparent bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        <span className="font-bold text-sm">{subject}</span>
                        {selectedSubjects.includes(subject) ? (
                          <CheckCircle size={20} className="text-green-700" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-center py-4 text-gray-400 text-sm">No subjects found matching your search.</p>
                  )}
                </div>

                {/* "All Subjects" Toggle */}
                <button 
                  type="button"
                  onClick={selectAll}
                  className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all border-2 ${
                    selectedSubjects.length === allAvailableSubjects.length
                      ? "bg-green-700 text-white border-green-700"
                      : "bg-white text-green-700 border-green-700 hover:bg-green-50"
                  }`}
                >
                  {selectedSubjects.length === allAvailableSubjects.length ? "Deselect All" : "Select All Subjects"}
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Contact */}
          {step === 3 && (
            <div className="animate-fadeIn space-y-6">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-gray-800 uppercase tracking-tight">
                <MapPin className="text-green-700" /> Contact Info
              </h2>
              <div className="space-y-4">
                <input 
                  type="text" 
                  required
                  className="w-full p-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-green-700 outline-none transition-all"
                  placeholder="Residential Address in Ibadan"
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
                <div className="flex items-center bg-gray-50 border-2 border-gray-50 rounded-2xl px-4 focus-within:bg-white focus-within:border-green-700 transition-all">
                  <span className="font-bold text-gray-400 mr-2 border-r pr-3">+234</span>
                  <input 
                    type="tel" 
                    required
                    className="w-full py-4 bg-transparent outline-none font-medium"
                    placeholder="WhatsApp Number"
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              
              {/* Summary of Selection */}
              {selectedSubjects.length > 0 && (
                <div className="p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
                  <p className="text-[10px] font-black text-yellow-700 uppercase tracking-widest mb-2">Selected Subjects:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSubjects.map(s => (
                      <span key={s} className="px-3 py-1 bg-white border border-yellow-200 rounded-full text-[10px] font-bold text-gray-700">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Form Navigation */}
          <div className="mt-12 flex justify-between gap-4">
            {step > 1 && (
              <button 
                type="button" 
                onClick={prevStep}
                className="px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest border-2 border-gray-100 text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition"
              >
                Back
              </button>
            )}
            
            {step < 3 ? (
              <button 
                type="button" 
                onClick={nextStep}
                disabled={step === 2 && selectedSubjects.length === 0}
                className="ml-auto bg-green-700 text-white px-12 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-green-800 transition shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            ) : (
              <button 
                type="submit" 
                className="ml-auto bg-yellow-400 text-black px-12 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-yellow-500 transition shadow-xl flex items-center gap-2"
              >
                Submit <Send size={16} />
              </button>
            )}
          </div>
        </form>
      </div>

      <footer className="mt-12 text-center space-y-2">
        <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.4em]">
          Daru-Salaam • Ibadan • Oyo State
        </p>
        <p className="text-gray-300 font-medium text-[9px] uppercase tracking-widest">
          Designed by Akins Graphix
        </p>
      </footer>
    </div>
  );
};

export default JoinUsPage;