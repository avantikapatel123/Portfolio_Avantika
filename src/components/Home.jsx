// import React from "react";
// import { FaDownload } from "react-icons/fa";
// import profileImage from "../assets/profile.png";

// const skills = ["HTML", "CSS", "JavaScript", "React"];

// const Home = () => {
//   return (
//     <section
//       id="home"
//       className="relative w-full h-screen flex items-center justify-center text-center
//       bg-gradient-to-br from-gray-900 via-black to-cyan-900"
//     >
//       {/* Optional overlay for depth */}
//       <div className="absolute inset-0 bg-black/20"></div>

//       <div className="relative z-10 flex flex-col items-center gap-6 px-4">
//         {/* Profile Image */}
//         <img
//           src={profileImage}
//           alt="Profile"
//           className="w-63 h-64 rounded-full border-4 border-white object-cover shadow-lg"
//         />

//         {/* Headline */}
//         <h1 className="text-4xl md:text-5xl font-bold text-white">
//           I am Avantika Patel
//         </h1>

//         {/* Subheadline */}
//         <p className="text-xl md:text-2xl text-gray-300">
//           Frontend Developer | HTML, CSS, JavaScript, React
//         </p>

//         {/* Description */}
//         <p className="text-gray-400 max-w-xl">
//           I build beautiful and responsive websites. Passionate about clean
//           code and smooth user experiences.
//         </p>

//         {/* Download CV Button */}
//         <a
//           href="https://drive.google.com/file/d/1kgVmMCm_yvZl9gzDOHpyuZKq40CrfajV/view?usp=sharing"
//           download
//           className="mt-4 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700
//           text-white font-semibold py-2 px-6 rounded-lg transition duration-300"
//         >
//           <FaDownload /> Download CV
//         </a>

//         {/* Skills Buttons */}
//         <div className="mt-6 flex flex-wrap justify-center gap-3">
//           {skills.map((skill) => (
//             <button
//               key={skill}
//               className="bg-white/10 hover:bg-blue-600 hover:text-white
//               text-blue-100 font-semibold py-2 px-4 rounded-lg transition duration-300"
//             >
//               {skill}
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Home;

import React from "react";
import { FaDownload } from "react-icons/fa";
import profileImage from "../assets/profile.png";

const skills = ["HTML", "CSS", "JavaScript", "React"];

const Home = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen bg-gradient-to-br from-gray-900 via-black to-cyan-900 flex items-center justify-center px-6"
    >
      {/* Optional overlay for depth */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl w-full flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <img
            src={profileImage}
            alt="Profile"
            className="w-80 h-96 md:w-96 md:h-[28rem] rounded-full border-4 border-white object-cover shadow-2xl"
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          {/* Headline */}
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            👋 Hi, I’m <span className="text-cyan-400">Avantika Patel</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-300">
            Frontend Developer 💻 | <span className="text-cyan-300">HTML, CSS, JavaScript, React</span>
          </p>

          {/* Description */}
          <p className="text-gray-400 max-w-lg">
            I build <span className="text-cyan-300 font-semibold">beautiful</span> and responsive websites with a focus on <span className="text-cyan-300 font-semibold">clean code</span> and smooth user experiences.  
            🚀 Passionate about learning, improving my skills, and creating amazing projects every day!
          </p>

          {/* Download CV Button */}
          <a
             href="https://drive.google.com/file/d/1kgVmMCm_yvZl9gzDOHpyuZKq40CrfajV/view?usp=sharing"
             target="_blank"
             rel="noopener noreferrer"
             className="mt-4 flex justify-center items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold py-2 px-5 rounded-lg transition duration-300 text-sm md:text-base"
          >
         <FaDownload /> Download CV
         </a>


          {/* Skills Buttons */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
            {skills.map((skill) => (
              <button
                key={skill}
                className="bg-white/10 hover:bg-cyan-500 hover:text-white text-cyan-200 font-semibold py-2 px-4 rounded-lg transition duration-300 text-sm md:text-base"
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
