import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Certifications",
    "Contact",
  ];

  return (
    <nav
      className="
      fixed top-0 left-0 w-full z-50
      bg-[#050816]/80
      backdrop-blur-xl
      border-b border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}

        <a
          href="#home"
          className="
          text-3xl
          font-bold
          tracking-wide
          "
        >
          <span className="text-white">Nitin S Vachche</span>
          <span className="text-[#E6B8AF]">.</span>
        </a>

        {/* Desktop Menu */}

        <ul
          className="
          hidden md:flex
          items-center
          gap-10
          text-gray-300
          "
        >
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="
                hover:text-[#E6B8AF]
                transition-all
                duration-300
                "
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side */}

        <div className="hidden md:flex items-center gap-4">

          <a
            href="https://www.linkedin.com/in/nitin-v-a54a61329"
            target="_blank"
            rel="noreferrer"
            className="
            w-11 h-11
            flex items-center justify-center
            rounded-full
            border border-white/10
            hover:border-[#E6B8AF]
            hover:text-[#E6B8AF]
            transition-all
            "
          >
            <FaLinkedin />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="
            flex items-center gap-2
            px-6 py-3
            rounded-full
            bg-[#E6B8AF]
            text-black
            font-semibold
            hover:scale-105
            transition-all
            "
          >
            <FaDownload />
            Resume
          </a>

        </div>

        {/* Mobile Icon */}

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div
          className="
          md:hidden
          bg-[#050816]
          border-t border-white/10
          "
        >
          <ul className="flex flex-col items-center gap-6 py-8">

            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </a>
              </li>
            ))}

            <a
              href="/resume.pdf"
              className="
              bg-[#E6B8AF]
              text-black
              px-6 py-3
              rounded-full
              "
            >
              Resume
            </a>

          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;