import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-4">
        
        {/* Social Icons */}
        <div className="flex gap-6 text-2xl">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition duration-300"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition duration-300"
          >
            <FaGithub />
          </a>
        </div>

        {/* Text */}
        <p className="text-blue-200 text-sm text-center">
          © {new Date().getFullYear()} Avantika Patel. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
