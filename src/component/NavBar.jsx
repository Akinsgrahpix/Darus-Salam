import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        dir="ltr"
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          <h1 className="text-2xl font-bold text-green-700">
            Darus-Salam
          </h1>

          <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
            <li className="relative">
              <a
                href="#home"
                className={`pb-1 ${
                  active === "home" ? "text-green-600 border-b-2 border-green-600" : ""
                }`}
              >
                Home
              </a>
            </li>

            <Link to="/about-us">
              <li className="relative">
                <a
                  href="#about"
                  className={`pb-1 ${
                    active === "about" ? "text-green-600 border-b-2 border-green-600" : ""
                  }`}
                >
                  About Us
                </a>
              </li>
            </Link>

            <li className="relative group">
              <a
                href="#programs"
                className={`pb-1 flex items-center ${
                  active === "programs" ? "text-green-600" : ""
                }`}
              >
                Programs
              </a>

              {/* Dropdown menu adjusted for LTR */}
              <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300">
                <a href="#quran" className="block px-4 py-2 hover:bg-green-50">Quran & Tajweed</a>
                <a href="#arabic" className="block px-4 py-2 hover:bg-green-50">Arabic Language</a>
                <a href="#grammar" className="block px-4 py-2 hover:bg-green-50">Nahwu (Grammar)</a>
                <a href="#morphology" className="block px-4 py-2 hover:bg-green-50">Sarf (Morphology)</a>
                <a href="#creed" className="block px-4 py-2 hover:bg-green-50">Aqidah (Creed)</a>
                <a href="#dictation" className="block px-4 py-2 hover:bg-green-50">Imla (Dictation)</a>
                <a href="#kids" className="block px-4 py-2 hover:bg-green-50">Children's Lessons</a>
              </div>
            </li>

            <li className="relative">
              <a
                href="#gallery"
                className={`pb-1 ${
                  active === "gallery" ? "text-green-600 border-b-2 border-green-600" : ""
                }`}
              >
                Gallery
              </a>
            </li>

            <li className="relative">
              <a
                href="#contact"
                className={`pb-1 ${
                  active === "contact" ? "text-green-600 border-b-2 border-green-600" : ""
                }`}
              >
                Contact Us
              </a>
            </li>
          </ul>

          <button
            onClick={() => setShowModal(true)}
            className="hidden md:block bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition"
          >
            Donate Now
          </button>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div dir="ltr" className="md:hidden bg-white px-6 pb-4 space-y-4 font-medium text-gray-700 shadow-inner">
            <a href="#home" className="block" onClick={closeMenu}>Home</a>
            <a href="#about" className="block" onClick={closeMenu}>About Us</a>
            <a href="#programs" className="block" onClick={closeMenu}>Programs</a>
            <a href="#gallery" className="block" onClick={closeMenu}>Gallery</a>
            <a href="#contact" className="block" onClick={closeMenu}>Contact Us</a>

            <button
              onClick={() => {
                setShowModal(true);
                closeMenu();
              }}
              className="w-full bg-green-600 text-white py-2 rounded-full hover:bg-green-700 transition"
            >
              Donate Now
            </button>
          </div>
        )}
      </nav>

      {/* Donation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div dir="ltr" className="bg-white rounded-2xl p-8 w-full max-w-md relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-4 text-green-700">
              Support Darus-Salam
            </h2>

            <p className="text-gray-600 mb-6">
              Your donation helps us provide Islamic education and serve the community.
            </p>

            <button className="w-full bg-green-600 text-white py-3 rounded-full font-semibold hover:bg-green-700 transition">
              Proceed to Donate
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;