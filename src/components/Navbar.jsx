import { useState } from "react";
import { Link } from "react-scroll";
import {
  FaHome,
  FaUser,
  FaBriefcase,
  FaProjectDiagram,
  FaTools,
  FaEnvelope,
  FaMoon,
  FaSun,
  FaAward,
  FaGraduationCap,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const linkProps = {
    smooth: "easeInOutQuad",
    duration: 200,
    offset: -80,
  };

  const navItemClass =
    "flex items-center gap-2 cursor-pointer hover:text-cyan-400 transition";

  return (
    <nav className="fixed w-full z-50 bg-gradient-to-br from-gray-900 via-black to-cyan-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold cursor-pointer">
          Avantika Patel
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          <li className={navItemClass}>
            <Link to="home" {...linkProps}><FaHome /> Home</Link>
          </li>
          <li className={navItemClass}>
            <Link to="about" {...linkProps}><FaUser /> About</Link>
          </li>
          <li className={navItemClass}>
            <Link to="experience" {...linkProps}><FaBriefcase /> Experience</Link>
          </li>
          <li className={navItemClass}>
            <Link to="skills" {...linkProps}><FaTools /> Skills</Link>
          </li>
          <li className={navItemClass}>
            <Link to="projects" {...linkProps}><FaProjectDiagram /> Projects</Link>
          </li>
          <li className={navItemClass}>
            <Link to="education" {...linkProps}><FaGraduationCap /> Education</Link>
          </li>
          <li className={navItemClass}>
            <Link to="achievements" {...linkProps}><FaAward /> Achievements</Link>
          </li>
          <li className={navItemClass}>
            <Link to="contact" {...linkProps}><FaEnvelope /> Contact</Link>
          </li>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl ml-3 hover:scale-110 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-black/90 px-6 py-4 space-y-4 text-sm font-medium">
          <li onClick={() => setMenuOpen(false)}>
            <Link to="home" {...linkProps} className={navItemClass}>
              <FaHome /> Home
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="about" {...linkProps} className={navItemClass}>
              <FaUser /> About
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="experience" {...linkProps} className={navItemClass}>
              <FaBriefcase /> Experience
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="skills" {...linkProps} className={navItemClass}>
              <FaTools /> Skills
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="projects" {...linkProps} className={navItemClass}>
              <FaProjectDiagram /> Projects
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="education" {...linkProps} className={navItemClass}>
              <FaGraduationCap /> Education
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="achievements" {...linkProps} className={navItemClass}>
              <FaAward /> Achievements
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="contact" {...linkProps} className={navItemClass}>
              <FaEnvelope /> Contact
            </Link>
          </li>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 text-lg pt-2"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
            Toggle Theme
          </button>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
