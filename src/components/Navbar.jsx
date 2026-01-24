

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
} from "react-icons/fa";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);

  const linkProps = {
    smooth: "easeInOutQuad",
    duration: 200,
    offset: -80,
  };

  return (
    <nav
      className={`fixed w-full z-50 bg-gradient-to-br from-gray-900 via-black to-cyan-900 text-white shadow-md`}
    >
      <div className="max-w-8xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Left Side - Logo / Name */}
        <h1 className="text-2xl font-bold cursor-pointer">Avantika Patel</h1>

        {/* Right Side - Menu + Theme Toggle */}
        <ul className="flex items-center gap-6 text-sm font-medium">
          <li className="cursor-pointer hover:text-cyan-400 transition">
            <Link to="home" {...linkProps} className="flex items-center gap-1">
              <FaHome /> Home
            </Link>
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition">
            <Link to="about" {...linkProps} className="flex items-center gap-1">
              <FaUser /> About
            </Link>
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition">
            <Link to="experience" {...linkProps} className="flex items-center gap-1">
              <FaBriefcase /> Experience
            </Link>
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition">
            <Link to="skills" {...linkProps} className="flex items-center gap-1">
              <FaTools /> Skills
            </Link>
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition">
            <Link to="projects" {...linkProps} className="flex items-center gap-1">
              <FaProjectDiagram /> Projects
            </Link>
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition">
            <Link to="education" {...linkProps} className="flex items-center gap-1">
              <FaGraduationCap /> Education
            </Link>
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition">
            <Link to="achievements" {...linkProps} className="flex items-center gap-1">
              <FaAward /> Achievements
            </Link>
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition">
            <Link to="contact" {...linkProps} className="flex items-center gap-1">
              <FaEnvelope /> Contact
            </Link>
          </li>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl ml-4 hover:scale-110 transition duration-300"
            title="Toggle Theme"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

