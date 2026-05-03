import React, { useState } from "react";
import { 
  LayoutDashboard, BookOpen, BarChart3, Users, 
  LogOut, Search, CheckCircle, MessageSquare,
  Mail, Lock, Phone, User as UserIcon, 
  GraduationCap, PlusCircle, Video, Trophy,
  ChevronRight, Clock, Star, Key, RefreshCw, 
  Settings, Calendar, ShieldCheck, Edit3, Trash2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DaruConnectPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [userRole, setUserRole] = useState("student"); // Options: student, teacher, admin, parent
  const [authView, setAuthView] = useState("login");

  // --- 1. AUTHENTICATION HANDLERS ---
  const handleLogin = (e) => { e.preventDefault(); setAuthView("verification"); };
  const handleVerification = (e) => { e.preventDefault(); setIsAuthenticated(true); };

  if (!isAuthenticated) {
    // Auth Gateway logic (Login/Register/Verify) remains as previously built...
    return <AuthGateway authView={authView} setAuthView={setAuthView} handleLogin={handleLogin} handleVerification={handleVerification} setUserRole={setUserRole} userRole={userRole} />;
  }

  return (
    <div dir="ltr" className="flex h-screen bg-[#F8FAF9] text-slate-900 font-sans">
      {/* SIDEBAR */}
      <aside className="w-72 bg-white border-r border-slate-100 flex flex-col p-8 hidden md:flex">
        <div className="mb-12">
          <h1 className="text-2xl font-black text-green-700 tracking-tighter uppercase">DaruConnect</h1>
          <p className="text-[10px] font-bold text-amber-500 tracking-widest uppercase">Portal v2.0</p>
        </div>
        <nav className="flex-1 space-y-2">
          <MenuBtn id="dashboard" label="Dashboard" icon={<LayoutDashboard size={20}/>} activeTab={activeTab} setActiveTab={setActiveTab} />
          <MenuBtn id="profile" label="My Profile" icon={<UserIcon size={20}/>} activeTab={activeTab} setActiveTab={setActiveTab} />
          {userRole === 'admin' && <MenuBtn id="admin" label="Manage Users" icon={<ShieldCheck size={20}/>} activeTab={activeTab} setActiveTab={setActiveTab} />}
          <MenuBtn id="academic" label="Academic" icon={<BookOpen size={20}/>} activeTab={activeTab} setActiveTab={setActiveTab} />
        </nav>
        <button onClick={() => setIsAuthenticated(false)} className="w-full flex items-center gap-4 px-4 py-4 rounded-xl font-bold text-sm text-red-400 hover:bg-red-50 transition-all">
          <LogOut size={20} /> Sign Out
        </button>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-20 bg-[#F8FAF9]/80 backdrop-blur-md px-10 py-6 flex justify-between items-center">
          <div className="flex items-center bg-white border border-slate-100 rounded-full px-5 py-2 w-96 shadow-sm">
            <Search size={18} className="text-slate-300" />
            <input type="text" placeholder="Search resources..." className="bg-transparent border-none focus:ring-0 text-sm w-full ml-3" />
          </div>
          <div className="flex items-center gap-4 text-right">
             <div>
                <p className="text-sm font-black text-slate-800">Muhammad Mahdi</p>
                <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest">{userRole} Account</p>
             </div>
             <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center text-white font-black uppercase">MM</div>
          </div>
        </header>

        <div className="px-10 pb-10">
          <AnimatePresence mode="wait">
            
            {/* --- PROFILE VIEW (Role-Specific) --- */}
            {activeTab === "profile" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-10 items-center">
                  <div className="w-32 h-32 bg-slate-100 rounded-2xl flex items-center justify-center relative border-4 border-white shadow-lg overflow-hidden">
                    <UserIcon size={48} className="text-slate-300" />
                    <button className="absolute bottom-0 w-full bg-black/50 text-white text-[8px] font-bold py-1 uppercase">Edit Photo</button>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Muhammad Mahdi Akandil</h2>
                    <p className="text-slate-400 font-medium italic mb-4">Ibadan, Oyo State, Nigeria</p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      <span className="bg-green-50 text-green-700 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">ID: DC-2026-04</span>
                      <span className="bg-amber-50 text-amber-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Class: Senior Tech</span>
                    </div>
                  </div>
                </div>

                {/* STUDENT PROFILE DETAILS */}
                {userRole === 'student' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
                      <h3 className="text-sm font-black text-slate-800 uppercase mb-6 flex items-center gap-2"><BarChart3 size={16} className="text-green-600"/> Academic Performance</h3>
                      <div className="space-y-4">
                        <PerformanceBar label="Arabic Grammar" score="92%" color="bg-green-600" />
                        <PerformanceBar label="AI Foundations" score="88%" color="bg-blue-600" />
                        <PerformanceBar label="Web Development" score="95%" color="bg-amber-600" />
                      </div>
                    </div>
                    <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
                      <h3 className="text-sm font-black text-slate-800 uppercase mb-6 flex items-center gap-2"><CheckCircle size={16} className="text-green-600"/> Attendance Summary</h3>
                      <div className="flex items-center justify-between">
                         <div>
                            <p className="text-4xl font-black text-slate-800">98.5%</p>
                            <p className="text-xs text-slate-400 font-bold uppercase">Average Attendance</p>
                         </div>
                         <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-700 font-black">ACTIVE</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TEACHER PROFILE DETAILS */}
                {userRole === 'teacher' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
                      <h3 className="text-sm font-black text-slate-800 uppercase mb-6 flex items-center gap-2"><BookOpen size={16} className="text-green-600"/> Subjects Assigned</h3>
                      <div className="flex gap-4">
                        {['Arabic Language', 'Nahwu', 'AI Integration'].map(sub => (
                          <div key={sub} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600">{sub}</div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
                      <h3 className="text-sm font-black text-slate-800 uppercase mb-6 flex items-center gap-2"><Calendar size={16} className="text-green-600"/> Class Schedule</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between text-xs font-bold bg-slate-50 p-3 rounded-lg border-l-4 border-amber-500">
                          <span>Monday: 9:00 AM</span>
                          <span className="text-slate-400 uppercase">Arabic Session</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold bg-slate-50 p-3 rounded-lg border-l-4 border-green-700">
                          <span>Wednesday: 4:00 PM</span>
                          <span className="text-slate-400 uppercase">AI Workshop</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* --- ADMIN MANAGEMENT VIEW --- */}
            {activeTab === "admin" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-black text-slate-800 tracking-tighter uppercase">Global User Management</h2>
                  <button className="bg-green-700 text-white px-6 py-3 rounded-xl font-black text-xs uppercase flex items-center gap-2">
                    <PlusCircle size={16} /> Add New User
                  </button>
                </div>
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase">User Name</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase">Role</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase">Status</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {[
                        { name: "Muhammad Mahdi", role: "Admin", status: "Active" },
                        { name: "Fatima Ahmed", role: "Teacher", status: "Active" },
                        { name: "Abdullahi Yusuf", role: "Student", status: "Pending" }
                      ].map((u, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 text-sm font-bold text-slate-800">{u.name}</td>
                          <td className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">{u.role}</td>
                          <td className="px-6 py-4">
                            <span className={`text-[8px] font-black px-2 py-1 rounded-full uppercase ${u.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-600'}`}>{u.status}</span>
                          </td>
                          <td className="px-6 py-4 flex justify-end gap-2">
                            <button className="p-2 text-slate-400 hover:text-green-700"><Edit3 size={16}/></button>
                            <button className="p-2 text-slate-400 hover:text-red-500"><Trash2 size={16}/></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* DASHBOARD VIEW (HOME) */}
            {activeTab === "dashboard" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <section className="bg-green-700 p-10 rounded-xl text-white shadow-xl relative overflow-hidden">
                  <div className="relative z-10">
                    <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">Assalamu Alaikum, Mahdi</h2>
                    <p className="text-green-100 opacity-80 font-medium italic">Universal Dashboard | Ibadan, Nigeria</p>
                  </div>
                </section>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm col-span-2">
                      <h3 className="font-black text-slate-800 uppercase text-xs mb-4">Quick Stats</h3>
                      <div className="grid grid-cols-2 gap-4">
                         <div className="p-6 bg-green-50 rounded-xl border border-green-100">
                            <p className="text-2xl font-black text-green-700">12</p>
                            <p className="text-[10px] font-bold text-green-600 uppercase">Active Courses</p>
                         </div>
                         <div className="p-6 bg-amber-50 rounded-xl border border-amber-100">
                            <p className="text-2xl font-black text-amber-600">8</p>
                            <p className="text-[10px] font-bold text-amber-500 uppercase">Tasks Pending</p>
                         </div>
                      </div>
                   </div>
                   <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm text-center flex flex-col justify-center">
                      <h4 className="text-4xl font-black text-green-700">92%</h4>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GPA Performance</p>
                   </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

// Helper Components
const MenuBtn = ({ id, label, icon, activeTab, setActiveTab }) => (
  <button onClick={() => setActiveTab(id)} className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl font-bold text-sm transition-all ${activeTab === id ? "bg-green-700 text-white shadow-lg" : "text-slate-400 hover:bg-green-50 hover:text-green-700"}`}>
    {icon} {label}
  </button>
);

const PerformanceBar = ({ label, score, color }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
      <span>{label}</span>
      <span>{score}</span>
    </div>
    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: score }} className={`h-full ${color}`} />
    </div>
  </div>
);

// AuthGateway placeholder (similar to previous implementation with role selector)
const AuthGateway = ({ authView, setAuthView, handleLogin, handleVerification, setUserRole, userRole }) => {
  return (
    <div className="min-h-screen bg-[#F0F2F1] flex items-center justify-center p-6 font-sans">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col md:row max-w-4xl w-full min-h-[500px]">
        <div className="md:w-5/12 bg-green-700 p-12 text-white flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl font-black uppercase">DaruConnect</h1>
          <p className="text-sm opacity-80 mt-4">Role-Based Learning Ecosystem</p>
        </div>
        <div className="md:w-7/12 p-12">
          {authView === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <h2 className="text-2xl font-black text-green-700 uppercase mb-8">Secure Portal Login</h2>
              <div className="space-y-2 mb-6">
                 <p className="text-xs font-black text-slate-400 uppercase">Select Role for Session</p>
                 <div className="flex gap-2">
                    {['Student', 'Teacher', 'Admin'].map(r => (
                      <button key={r} type="button" onClick={() => setUserRole(r.toLowerCase())} className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase border transition-all ${userRole === r.toLowerCase() ? 'bg-green-700 text-white border-green-700' : 'border-slate-100 text-slate-400'}`}>{r}</button>
                    ))}
                 </div>
              </div>
              <input type="email" placeholder="Email" className="w-full p-4 bg-slate-50 rounded-xl" required />
              <input type="password" placeholder="Password" className="w-full p-4 bg-slate-50 rounded-xl" required />
              <button className="w-full bg-green-700 text-white py-4 rounded-xl font-black uppercase shadow-lg">Enter Portal</button>
            </form>
          ) : (
            <div className="text-center py-10">
               <h2 className="text-2xl font-black text-green-700 mb-4">Verification Sent</h2>
               <p className="text-slate-400 mb-8">A 4-digit code was sent to your contact info.</p>
               <button onClick={handleVerification} className="w-full bg-green-700 text-white py-4 rounded-xl font-black uppercase">Verify & Dashboard</button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default DaruConnectPage;