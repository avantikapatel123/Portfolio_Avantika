import React from "react";
import { FaDownload } from "react-icons/fa";
import profileImage from "../assets/profile.png";

const skills = ["HTML", "CSS", "JavaScript", "React"];

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full bg-gradient-to-br from-gray-900 via-black to-cyan-900 flex items-center px-6"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 py-20">
        
        {/* Text Content */}
        <div className="flex flex-col gap-4 text-center md:text-left max-w-xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            👋 Hi, I’m{" "}
            <span className="text-cyan-400">Avantika Patel</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-300">
            Frontend Developer 💻 |{" "}
            <span className="text-cyan-300">
              HTML, CSS, JavaScript, React
            </span>
          </p>

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            I build{" "}
            <span className="text-cyan-300 font-semibold">
              beautiful
            </span>{" "}
            and responsive websites with a focus on{" "}
            <span className="text-cyan-300 font-semibold">
              clean code
            </span>{" "}
            and smooth user experiences. 🚀 Passionate about learning,
            improving my skills, and creating amazing projects every day!
          </p>

          {/* Download CV */}
          <div className="flex justify-center md:justify-start">
            <a
              href="https://drive.google.com/file/d/1kgVmMCm_yvZl9gzDOHpyuZKq40CrfajV/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2
                         bg-cyan-500 hover:bg-cyan-400
                         text-white font-semibold
                         py-2 px-6 rounded-lg
                         transition duration-300 text-sm sm:text-base"
            >
              <FaDownload />
              Download CV
            </a>
          </div>

          {/* Skills */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-white/10 hover:bg-cyan-500
                           hover:text-white text-cyan-200
                           font-semibold py-2 px-4
                           rounded-lg transition duration-300
                           text-xs sm:text-sm md:text-base"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex-shrink-0 flex justify-center">
          <img
            src={profileImage}
            alt="Profile"
            className="w-56 h-56 sm:w-64 sm:h-64
                       md:w-80 md:h-80
                       lg:w-96 lg:h-96
                       rounded-full border-4 border-white
                       object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
