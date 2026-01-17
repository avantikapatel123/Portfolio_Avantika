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
} from "react-icons/fa";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);

  const linkProps = {
    smooth: "easeInOutQuad",
    duration: 200,     // 🔥 FAST scroll
    offset: -80,       // navbar height fix
  };

  return (
    <nav
      className={`fixed w-full z-50 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      } shadow-md`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold cursor-pointer">
          Avantika
        </h1>

        {/* Menu */}
        <ul className="flex items-center gap-6 text-sm font-medium">
          <li className="cursor-pointer hover:text-blue-500">
            <Link to="home" {...linkProps} className="flex items-center gap-1">
              <FaHome /> Home
            </Link>
          </li>

          <li className="cursor-pointer hover:text-blue-500">
            <Link to="about" {...linkProps} className="flex items-center gap-1">
              <FaUser /> About
            </Link>
          </li>

          <li className="cursor-pointer hover:text-blue-500">
            <Link to="experience" {...linkProps} className="flex items-center gap-1">
              <FaBriefcase /> Experience
            </Link>
          </li>

          <li className="cursor-pointer hover:text-blue-500">
            <Link to="skills" {...linkProps} className="flex items-center gap-1">
              <FaTools /> Skills
            </Link>
          </li>

          <li className="cursor-pointer hover:text-blue-500">
            <Link to="projects" {...linkProps} className="flex items-center gap-1">
              <FaProjectDiagram /> Projects
            </Link>
          </li>

          <li className="cursor-pointer hover:text-blue-500">
            <Link to="contact" {...linkProps} className="flex items-center gap-1">
              <FaEnvelope /> Contact
            </Link>
          </li>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl ml-4"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
