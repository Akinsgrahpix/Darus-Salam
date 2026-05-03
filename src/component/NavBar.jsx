import React, { useState, useEffect } from "react";
import { Menu, X, LayoutDashboard } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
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

  // Helper: is a given route the current page?
  const isRoute = (path) => location.pathname === path;

  // Active link class helper for hash-based sections
  const sectionClass = (id) =>
    `pb-1 transition-colors duration-200 ${
      active === id
        ? "text-green-600 border-b-2 border-green-600"
        : "hover:text-green-600"
    }`;

  // Active link class helper for router-based pages
  const routeClass = (path) =>
    `pb-1 transition-colors duration-200 ${
      isRoute(path)
        ? "text-green-600 border-b-2 border-green-600"
        : "hover:text-green-600"
    }`;

  return (
    <>
      <nav
        dir="ltr"
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

          {/* Logo */}
          <Link to="/">
            <h1 className="text-2xl font-bold text-green-700 cursor-pointer">
              Darus-Salam
            </h1>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 font-medium text-gray-700 items-center">

            <li>
              <Link to="/" className={routeClass("/")}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/about-us" className={routeClass("/about-us")}>
                About Us
              </Link>
            </li>

            {/* Programs with dropdown */}
            <li className="relative group">
              <a
                href="#programs"
                className={`pb-1 flex items-center gap-1 transition-colors duration-200 ${
                  active === "programs"
                    ? "text-green-600 border-b-2 border-green-600"
                    : "hover:text-green-600"
                }`}
              >
                Programs
                <svg
                  className="w-3 h-3 mt-0.5 transition-transform duration-200 group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>

              {/* Dropdown */}
              <div className="absolute left-0 mt-2 w-52 bg-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 border border-gray-100">
                 <Link to="/quran-tajweed" className="block px-4 py-2 text-sm hover:bg-green-50 hover:text-green-700 rounded-t-lg">
                 Quran &amp; Tajweed
                </Link>
                 <Link to="/arabic-language" className="block px-4 py-2 text-sm hover:bg-green-50 hover:text-green-700">
                 Arabic Language
                </Link>
                 <Link to="/nahwu" className="block px-4 py-2 text-sm hover:bg-green-50 hover:text-green-700">
                 Nahwu (Grammar)
                </Link>
                <a href="#morphology"  className="block px-4 py-2 text-sm hover:bg-green-50 hover:text-green-700">Sarf (Morphology)</a>
                <a href="#creed"       className="block px-4 py-2 text-sm hover:bg-green-50 hover:text-green-700">Aqidah (Creed)</a>
                <a href="#dictation"   className="block px-4 py-2 text-sm hover:bg-green-50 hover:text-green-700">Imla (Dictation)</a>
                <a href="#kids"        className="block px-4 py-2 text-sm hover:bg-green-50 hover:text-green-700 rounded-b-lg">Children&apos;s Lessons</a>
              </div>
            </li>

            <li>
              <a href="#gallery" className={sectionClass("gallery")}>
                Gallery
              </a>
            </li>

            <li>
              <a href="#contact" className={sectionClass("contact")}>
                Contact Us
              </a>
            </li>
          </ul>

          {/* Portal Button (desktop) */}
          <Link
            to="/daru-connect"
            className="hidden md:flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition font-medium"
          >
            <LayoutDashboard size={18} />
            Portal
          </Link>

          {/* Hamburger (mobile) */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            dir="ltr"
            className="md:hidden bg-white px-6 pb-6 pt-2 space-y-4 font-medium text-gray-700 shadow-inner"
          >
            <Link
              to="/"
              className={`block ${isRoute("/") ? "text-green-600 font-semibold" : ""}`}
              onClick={closeMenu}
            >
              Home
            </Link>

            <Link
              to="/about-us"
              className={`block ${isRoute("/about-us") ? "text-green-600 font-semibold" : ""}`}
              onClick={closeMenu}
            >
              About Us
            </Link>

            <a href="#programs" className="block" onClick={closeMenu}>Programs</a>
            <a href="#gallery"  className="block" onClick={closeMenu}>Gallery</a>
            <a href="#contact"  className="block" onClick={closeMenu}>Contact Us</a>

            <Link
              to="/daru-connect"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 w-full bg-green-600 text-white py-2 rounded-full hover:bg-green-700 transition font-semibold"
            >
              <LayoutDashboard size={18} />
              Portal
            </Link>
          </div>
        )}
      </nav>
    </>
  );
};

export default NavBar;