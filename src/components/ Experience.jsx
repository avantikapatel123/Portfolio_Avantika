import { FaUsers, FaChalkboardTeacher, FaLightbulb, FaRocket } from "react-icons/fa";

const experiences = [
  {
    role: "Life Skills Coordinator",
    organization: "Navgurukul",
    description: [
      "Conducted life skills sessions focusing on communication, teamwork, confidence building, and adaptability 💡.",
      "Mentored students to improve problem-solving skills and professional behavior 📝.",
      "Supported students in personal growth and emotional well-being through regular interactions 🌱.",
    ],
    icon: <FaUsers className="text-cyan-400 text-3xl mb-2" />,
  },
  {
    role: "Academic Coordinator",
    organization: "Navgurukul",
    description: [
      "Assisted in managing academic schedules and coordinating daily learning activities 📅.",
      "Helped students understand technical concepts and supported their learning journey 💻.",
      "Coordinated between students and mentors to ensure smooth academic progress 🚀.",
    ],
    icon: <FaChalkboardTeacher className="text-yellow-400 text-3xl mb-2" />,
  },
  
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="w-full px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-cyan-900 text-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-center mb-12 text-white">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-cyan-400/50 transition duration-300"
            >
              {/* Icon */}
              <div className="flex items-center mb-3 gap-3">
                {exp.icon}
                <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
              </div>

              <p className="text-cyan-400 text-sm mb-3">{exp.organization}</p>

              <ul className="list-disc list-inside text-gray-300 space-y-2">
                {exp.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
