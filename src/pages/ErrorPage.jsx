import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Search } from "lucide-react";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-100 px-6 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-30 top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-green-300 rounded-full blur-3xl opacity-20 bottom-10 right-10"></div>

      <div className="text-center max-w-xl bg-white/70 backdrop-blur-lg p-10 rounded-3xl shadow-xl border border-green-100">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <AlertTriangle className="w-12 h-12 text-green-700" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-6xl font-extrabold text-green-900 mb-2">
          404
        </h1>

        {/* Subtitle */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Page Not Found
        </h2>

        {/* Arabic Touch */}
        <p className="text-green-800 mb-4 font-medium">
          الصفحة غير موجودة
        </p>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          The page you are looking for might have been removed, renamed,
          or is temporarily unavailable.
        </p>

        {/* Search Box */}
        <div className="flex items-center border rounded-xl overflow-hidden mb-6 bg-white shadow-sm">
          <input
            type="text"
            placeholder="Search the website..."
            className="flex-1 px-4 py-3 outline-none"
          />
          <button className="bg-green-700 px-4 py-3 text-white hover:bg-green-800 transition">
            <Search size={18} />
          </button>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-green-700 text-white px-6 py-3 rounded-xl shadow hover:bg-green-800 transition transform hover:scale-105"
          >
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="border border-green-700 text-green-700 px-6 py-3 rounded-xl hover:bg-green-100 transition transform hover:scale-105"
          >
            Go Back
          </button>
        </div>

        {/* Quote */}
        <p className="mt-8 text-sm italic text-gray-500">
          “And Allah is the best of planners.”
        </p>

        {/* Footer */}
        <p className="mt-4 text-xs text-gray-400">
          Darus-Salam Islamic School © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;