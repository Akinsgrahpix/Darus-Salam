import React, { useState, useRef } from 'react';
import { 
  CheckCircle, GraduationCap, BookOpen, ArrowLeft, 
  ArrowRight, Send, Loader2, Phone, Mail, User, 
  MapPin, Sparkles, Clock, Camera, Upload
} from 'lucide-react';

const ApplyPage = () => {
  const [step, setStep] = useState(0); 
  const [admissionType, setAdmissionType] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const formTopRef = useRef(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    surname: '', firstName: '', middleName: '', dob: '', gender: '',
    address: '', city: '', state: '', postalCode: '', country: 'Nigeria',
    appliedClass: '', phone: '', medical: '',
    parentName: '', relationship: '', parentPhone: '', parentEmail: '',
    emergencyName: '', emergencyPhone: '',
    formerMadrasah: '', goal: '',
    agreed: false,
    passportPhoto: null
  });

  const isStepValid = () => {
    switch(step) {
      case 1:
        return formData.surname && formData.firstName && formData.dob && 
               formData.gender && formData.address && formData.appliedClass && imagePreview;
      case 2:
        return formData.parentName && formData.relationship && 
               formData.parentPhone && formData.parentEmail.includes('@');
      case 3:
        return formData.formerMadrasah.length > 2;
      case 4:
        return formData.agreed;
      default:
        return true;
    }
  };

  const nextStep = () => {
    setStep((prev) => prev + 1);
    formTopRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
    formTopRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, passportPhoto: file }));
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(5);
    }, 2000);
  };

  const classOptions = admissionType === 'Physical' 
    ? ['Creche', 'Nursery', 'Primary', 'JSS 1', 'JSS 2', 'JSS 3']
    : ['Beginner Arabic', 'Intermediate Arabic', 'Advanced Quranic Studies', 'Islamic Jurisprudence'];

  return (
    <div className="min-h-screen bg-[#F9FAF8] flex flex-col items-center justify-center p-4 md:p-8 font-sans transition-colors duration-500">
      
      {/* Header with Step Indicator */}
      {step > 0 && step < 5 && (
        <div className="mb-8 text-center animate-in fade-in zoom-in duration-700" ref={formTopRef}>
          <h2 className="text-2xl font-black text-green-700 tracking-tight uppercase">Darussalam Portal</h2>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="h-1 w-8 bg-[#DAA520] rounded-full"></span>
            <p className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase">
              {admissionType} Application
            </p>
            <span className="h-1 w-8 bg-[#DAA520] rounded-full"></span>
          </div>
        </div>
      )}

      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20 relative transition-all duration-500">
        
        {/* Progress Bar */}
        {step > 0 && step < 5 && (
          <div className="w-full h-1.5 bg-gray-100/50 flex overflow-hidden">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className={`h-full transition-all duration-1000 ease-out ${step >= i ? 'bg-green-700' : 'bg-transparent'}`}
                style={{ width: '25%' }}
              />
            ))}
          </div>
        )}

        {/* Step 0: Initial Selection */}
        {step === 0 && (
          <div className="p-8 md:p-12 flex flex-col md:flex-row gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div 
              onClick={() => { setAdmissionType('Physical'); nextStep(); }}
              className="flex-1 bg-white p-8 rounded-[2.5rem] border-2 border-transparent hover:border-green-700 shadow-lg hover:shadow-2xl transition-all cursor-pointer group text-center transform hover:-translate-y-1"
            >
              <div className="bg-gray-50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-700 transition-colors duration-500">
                <GraduationCap size={40} className="text-green-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Physical School</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">On-campus learning for Creche, Nursery, and Secondary levels.</p>
              <span className="inline-block px-6 py-2 rounded-full bg-green-700/10 text-green-700 font-bold text-xs uppercase tracking-widest">Apply Now</span>
            </div>

            <div 
              onClick={() => { setAdmissionType('Online'); nextStep(); }}
              className="flex-1 bg-white p-8 rounded-[2.5rem] border-2 border-transparent hover:border-[#DAA520] shadow-lg hover:shadow-2xl transition-all cursor-pointer group text-center transform hover:-translate-y-1"
            >
              <div className="bg-gray-50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#DAA520] transition-colors duration-500">
                <BookOpen size={40} className="text-[#DAA520] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Online Madrasah</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">Global virtual classrooms for Arabic and Islamic studies.</p>
              <span className="inline-block px-6 py-2 rounded-full bg-[#DAA520]/10 text-[#DAA520] font-bold text-xs uppercase tracking-widest">Apply Online</span>
            </div>
          </div>
        )}

        {/* Form Steps */}
        {step > 0 && step < 5 && (
          <div className="p-8 md:p-10 transition-all duration-500">
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                  <div className="flex items-center gap-3">
                    <User size={20} className="text-green-700" />
                    <h4 className="text-sm font-black text-gray-800 tracking-widest uppercase">1. Applicant Details</h4>
                  </div>
                  <Sparkles size={18} className="text-[#DAA520] animate-pulse" />
                </div>

                {/* Passport Photo Upload Area */}
                <div className="flex justify-center py-2">
                  <div 
                    onClick={() => fileInputRef.current.click()}
                    className="relative w-32 h-40 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/50 flex flex-col items-center justify-center cursor-pointer hover:border-green-700 hover:bg-white transition-all overflow-hidden group"
                  >
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Camera size={24} className="text-gray-300 mb-2 group-hover:text-green-700 transition-colors" />
                        <span className="text-[10px] font-black text-gray-400 uppercase text-center px-2">Passport Photo *</span>
                      </>
                    )}
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleImageChange} 
                      accept="image/*" 
                      className="hidden" 
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Upload size={20} className="text-white" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input name="surname" value={formData.surname} onChange={handleInputChange} type="text" placeholder="Surname *" className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-green-700/20 outline-none transition-all font-medium" />
                  <input name="firstName" value={formData.firstName} onChange={handleInputChange} type="text" placeholder="First Name *" className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-green-700/20 outline-none transition-all font-medium" />
                  <input name="middleName" value={formData.middleName} onChange={handleInputChange} type="text" placeholder="Middle Name" className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-green-700/20 outline-none transition-all font-medium" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Date of Birth</label>
                    <input name="dob" value={formData.dob} onChange={handleInputChange} type="date" className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none focus:bg-white transition-all" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Gender</label>
                    <select name="gender" value={formData.gender} onChange={handleInputChange} className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none font-medium focus:bg-white transition-all">
                      <option value="">Select...</option>
                      <option>Male</option>
                      <option>Female</option>
                    </select>
                  </div>
                </div>
                <input name="address" value={formData.address} onChange={handleInputChange} type="text" placeholder="Residential Address *" className="w-full p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none font-medium focus:bg-white transition-all" />
                <div className="grid grid-cols-3 gap-4">
                  <input name="city" value={formData.city} onChange={handleInputChange} type="text" placeholder="City" className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none font-medium focus:bg-white transition-all" />
                  <input name="state" value={formData.state} onChange={handleInputChange} type="text" placeholder="State" className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none font-medium focus:bg-white transition-all" />
                  <select name="appliedClass" value={formData.appliedClass} onChange={handleInputChange} className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none font-medium text-sm focus:bg-white transition-all">
                    <option value="">Class...</option>
                    {classOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                  <Mail size={20} className="text-green-700" />
                  <h4 className="text-sm font-black text-gray-800 tracking-widest uppercase">2. Parent / Guardian</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input name="parentName" value={formData.parentName} onChange={handleInputChange} type="text" placeholder="Guardian Full Name *" className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none font-medium focus:bg-white transition-all" />
                  <input name="relationship" value={formData.relationship} onChange={handleInputChange} type="text" placeholder="Relationship *" className="p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none font-medium focus:bg-white transition-all" />
                </div>
                <div className="flex items-center border border-gray-100 rounded-xl px-4 bg-gray-50/50 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-700/10 transition-all">
                  <Phone size={18} className="text-gray-400 mr-2" />
                  <input name="parentPhone" value={formData.parentPhone} onChange={handleInputChange} type="tel" placeholder="WhatsApp Number *" className="w-full py-3.5 bg-transparent outline-none font-medium" />
                </div>
                <input name="parentEmail" value={formData.parentEmail} onChange={handleInputChange} type="email" placeholder="Guardian Email Address *" className="w-full p-3.5 border border-gray-100 rounded-xl bg-gray-50/50 outline-none font-medium focus:bg-white transition-all" />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 py-10 text-center animate-in fade-in slide-in-from-right-8 duration-500">
                <MapPin size={40} className="text-[#DAA520] mx-auto opacity-30" />
                <h4 className="text-sm font-black text-gray-800 uppercase tracking-widest">3. Previous Education</h4>
                <div className="max-w-md mx-auto space-y-4">
                  <input 
                    name="formerMadrasah" 
                    value={formData.formerMadrasah} 
                    onChange={handleInputChange} 
                    type="text" 
                    placeholder="Former School Name *" 
                    className="w-full p-5 border-2 border-gray-50 rounded-[2rem] text-center text-lg font-bold focus:border-green-700 outline-none transition-all bg-gray-50/50 shadow-inner focus:bg-white" 
                  />
                  <p className="text-xs text-gray-400 italic">"Seeking knowledge is an obligation upon every Muslim." — Hadith</p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                  <CheckCircle size={20} className="text-green-700" />
                  <h4 className="text-sm font-black text-gray-800 tracking-widest uppercase">4. Final Declaration</h4>
                </div>
                <div className="bg-green-50/30 backdrop-blur-sm p-6 rounded-[2rem] border border-green-100 text-[11px] text-gray-600 leading-relaxed font-medium">
                  <p className="mb-2 uppercase font-black text-green-700 tracking-widest">School Rules:</p>
                  <ul className="space-y-1.5">
                    <li>• Punctuality is strictly required for all sessions.</li>
                    <li>• Islamic attire according to Sunnah is mandatory.</li>
                    <li>• Fees must be cleared within the first two weeks.</li>
                  </ul>
                </div>
                <label className="flex items-center space-x-4 p-5 border-2 border-gray-50 rounded-2xl cursor-pointer hover:bg-gray-50/50 transition-all group">
                  <input 
                    name="agreed" 
                    checked={formData.agreed} 
                    onChange={handleInputChange} 
                    type="checkbox" 
                    className="w-6 h-6 accent-green-700 rounded-lg transition-transform group-active:scale-90" 
                  />
                  <span className="text-xs font-bold text-gray-700 uppercase tracking-tight">I certify all information is correct</span>
                </label>
              </div>
            )}

            {/* Navigation */}
            <div className="mt-12 flex items-center justify-between">
              <button 
                onClick={prevStep}
                className="flex items-center text-gray-400 font-black text-[10px] tracking-[0.3em] hover:text-green-700 transition-all uppercase hover:translate-x-[-4px]"
              >
                <ArrowLeft size={16} className="mr-2" /> Previous
              </button>
              
              <button 
                disabled={!isStepValid() || isSubmitting}
                onClick={step === 4 ? handleSubmit : nextStep}
                className={`flex items-center px-10 py-4 rounded-full font-black text-[10px] tracking-[0.3em] shadow-xl transition-all transform active:scale-95 uppercase 
                  ${!isStepValid() ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' : 
                    step === 4 ? 'bg-[#DAA520] text-white hover:scale-105' : 'bg-green-700 text-white hover:scale-105'}`}
              >
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : (
                  <>
                    {step === 4 ? 'Submit Application' : 'Continue'}
                    {step === 4 ? <Send size={16} className="ml-2" /> : <ArrowRight size={16} className="ml-2" />}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Success */}
        {step === 5 && (
          <div className="p-16 text-center animate-in zoom-in fade-in duration-1000">
            <div className="relative inline-block mb-6">
              <CheckCircle size={70} className="text-green-500 relative z-10" />
              <div className="absolute inset-0 bg-green-200 blur-2xl opacity-50 animate-pulse"></div>
            </div>
            <h2 className="text-3xl font-black text-gray-800 mb-2 uppercase tracking-tighter">Mabrooke!</h2>
            <p className="text-gray-400 mb-10 max-w-xs mx-auto text-sm font-bold leading-relaxed">
              Assalamu Alaikum, {formData.firstName}. Your application is submitted. We will contact you via {formData.parentEmail} soon.
            </p>
            <button onClick={() => window.location.reload()} className="bg-green-700 text-white px-12 py-4 rounded-full font-black text-[10px] tracking-[0.4em] uppercase shadow-2xl hover:scale-105 active:scale-95 transition-all">
              Back to Home
            </button>
          </div>
        )}
      </div>

      <p className="mt-8 text-[9px] text-gray-300 font-bold tracking-[0.5em] uppercase animate-pulse">
        Akins Graphix • Darussalam © 2026
      </p>
    </div>
  );
};

export default ApplyPage;