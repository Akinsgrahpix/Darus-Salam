import React from "react";

const Footer = () => {
  return (
    <footer dir="ltr" className="bg-green-900 text-gray-100 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-8">

        {/* Brand Section */}
        <div className="space-y-4 text-left">
          <h1 className="text-2xl font-bold text-yellow-400">
            Darus-Salam
          </h1>

          <p className="italic">"Knowledge & Service"</p>

          <p className="text-gray-300 text-sm leading-relaxed">
            Nurturing young minds through authentic Islamic education and academic excellence.
          </p>
        </div>

        {/* Quick Links Section */}
        <div className="text-left">
          <h3 className="text-lg font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-yellow-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-yellow-400 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/programs" className="hover:text-yellow-400 transition">
                Programs
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-yellow-400 transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Information Section */}
        <div className="text-left">
          <h3 className="text-lg font-semibold mb-4">
            Contact Information
          </h3>

          <p className="text-gray-300">
            123 Darus-Salam Street, Oyo State, Nigeria
          </p>

          <p className="text-gray-300">
            +234 801 234 5678
          </p>

          <p className="text-gray-300">
            info@darussalam.org
          </p>

          {/* Social Icons adjusted for LTR */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-yellow-400 transition">🌐</a>
            <a href="#" className="hover:text-yellow-400 transition">📘</a>
            <a href="#" className="hover:text-yellow-400 transition">🐦</a>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="mt-12 border-t border-green-800 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Darus-Salam Arabic & Islamic Centre. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;