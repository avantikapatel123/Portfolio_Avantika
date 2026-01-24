// import {
//   FaHtml5,
//   FaCss3Alt,
//   FaJs,
//   FaReact,
//   FaUserFriends,
//   FaLightbulb,
//   FaBolt,
// } from "react-icons/fa";

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="w-full px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
//     >
//       <div className="max-w-7xl mx-auto">
//         {/* Section Heading */}
//         <h2 className="text-3xl font-bold mb-12 text-center text-white">
//           About Me
//         </h2>

//         <div className="flex flex-col md:flex-row items-center gap-10">
//           {/* Left Side - Info */}
//           <div className="md:w-1/2 space-y-4 text-gray-300">
//             <p>
//               Hi! My name{" "}
//               <span className="font-semibold text-white">Avantika Patel</span> and I am studying at{" "}
//               <span className="font-semibold text-white">Navgurukul, School of Programming</span>.
//             </p>

//             <p>
//               I have learned{" "}
//               <span className="font-semibold text-white">HTML, CSS, JavaScript, and React</span>{" "}
//               and I enjoy building clean and responsive web applications.
//             </p>

//             <p>
//               Along with technical skills, I have strong soft skills like{" "}
//               <span className="font-semibold text-white">teamwork, adaptability, and quick learning</span>.
//               I love collaborating with others and improving myself every day.
//             </p>
//           </div>

//           {/* Right Side - Skills */}
//           <div className="md:w-1/2 grid grid-cols-2 gap-6">
//             {/* HTML */}
//             <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg">
//               <FaHtml5 className="text-orange-500 text-4xl mb-2" />
//               <span className="text-white font-semibold">HTML</span>
//             </div>

//             {/* CSS */}
//             <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg">
//               <FaCss3Alt className="text-blue-500 text-4xl mb-2" />
//               <span className="text-white font-semibold">CSS</span>
//             </div>

//             {/* JavaScript */}
//             <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg">
//               <FaJs className="text-yellow-400 text-4xl mb-2" />
//               <span className="text-white font-semibold">JavaScript</span>
//             </div>

//             {/* React */}
//             <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg">
//               <FaReact className="text-cyan-400 text-4xl mb-2" />
//               <span className="text-white font-semibold">React</span>
//             </div>

//             {/* Teamwork */}
//             <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg">
//               <FaUserFriends className="text-purple-400 text-4xl mb-2" />
//               <span className="text-white font-semibold">Teamwork</span>
//             </div>

//             {/* Adaptability */}
//             <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg">
//               <FaLightbulb className="text-yellow-300 text-4xl mb-2" />
//               <span className="text-white font-semibold">Adaptability</span>
//             </div>

//             {/* Quick Learning */}
//             <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg">
//               <FaBolt className="text-red-400 text-4xl mb-2" />
//               <span className="text-white font-semibold">Quick Learning</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;



import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaUserFriends,
  FaLightbulb,
  FaBolt,
} from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="w-full px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-cyan-900 text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold mb-12 text-center text-white">
          About Me
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left Side - Info */}
          <div className="md:w-1/2 space-y-4 text-gray-300">
            <p>
              Hi! My name{" "}
              <span className="font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Avantika Patel
              </span>{" "}
              and I am studying at{" "}
              <span className="font-semibold text-white">
                Navgurukul, School of Programming
              </span>.
            </p>

            <p>
              I have learned{" "}
              <span className="font-semibold text-cyan-300">
                HTML, CSS, JavaScript, and React
              </span>{" "}
              and I enjoy building <span className="text-cyan-300 font-semibold">clean</span> 
              and <span className="text-cyan-300 font-semibold">responsive</span> web applications.
            </p>

            <p>
              Along with technical skills, I have strong soft skills like{" "}
              <span className="text-purple-300 font-semibold">teamwork</span>,{" "}
              <span className="text-yellow-300 font-semibold">adaptability</span>, and{" "}
              <span className="text-red-400 font-semibold">quick learning</span>.  
              I love collaborating with others and improving myself every day 🚀.
            </p>
          </div>

          {/* Right Side - Skills */}
          <div className="md:w-1/2 grid grid-cols-2 gap-6">
            {/* HTML */}
            <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-cyan-400/50 transition duration-300">
              <FaHtml5 className="text-orange-500 text-4xl mb-2" />
              <span className="text-white font-semibold">HTML</span>
            </div>

            {/* CSS */}
            <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-blue-500/50 transition duration-300">
              <FaCss3Alt className="text-blue-500 text-4xl mb-2" />
              <span className="text-white font-semibold">CSS</span>
            </div>

            {/* JavaScript */}
            <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-yellow-400/50 transition duration-300">
              <FaJs className="text-yellow-400 text-4xl mb-2" />
              <span className="text-white font-semibold">JavaScript</span>
            </div>

            {/* React */}
            <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-cyan-400/50 transition duration-300">
              <FaReact className="text-cyan-400 text-4xl mb-2" />
              <span className="text-white font-semibold">React</span>
            </div>

            {/* Teamwork */}
            <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-purple-400/50 transition duration-300">
              <FaUserFriends className="text-purple-400 text-4xl mb-2" />
              <span className="text-white font-semibold">Teamwork</span>
            </div>

            {/* Adaptability */}
            <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-yellow-300/50 transition duration-300">
              <FaLightbulb className="text-yellow-300 text-4xl mb-2" />
              <span className="text-white font-semibold">Adaptability</span>
            </div>

            {/* Quick Learning */}
            <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-red-400/50 transition duration-300">
              <FaBolt className="text-red-400 text-4xl mb-2" />
              <span className="text-white font-semibold">Quick Learning</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
