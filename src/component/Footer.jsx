import React from "react";
import { Link } from "react-router-dom";
import { Globe, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-green-900 text-gray-100 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-8 text-center md:text-left">

        {/* Brand Section */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-yellow-400">
            Darus-Salam
          </h1>
          <p className="italic">"Knowledge & Service"</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            Nurturing young minds through authentic Islamic education and academic excellence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about-us" className="hover:text-yellow-400 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/programs" className="hover:text-yellow-400 transition">
                Programs
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-400 transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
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
            info@darus-salam.org
          </p>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start space-x-4 mt-4">
            <a href="#" aria-label="Website" className="hover:text-yellow-400 transition">
              <Globe size={20} />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-yellow-400 transition">
              <Facebook size={20} />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-yellow-400 transition">
              <Twitter size={20} />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="mt-12 border-t border-green-800 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Darus-Salam Arabic & Islamic Centre. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;