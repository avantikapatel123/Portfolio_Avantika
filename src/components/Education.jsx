import { FaGraduationCap, FaSchool, FaUniversity } from "react-icons/fa";

const Education = () => {
  const educationData = [
    {
      icon: <FaSchool className="text-4xl text-cyan-400 mb-4" />,
      degree: "Higher Secondary (12th)",
      field: "Completed",
      year: "2023",
    },
    {
      icon: <FaUniversity className="text-4xl text-cyan-400 mb-4" />,
      degree: "NavGurukul Foundation for Social Welfare",
      field: "Software Engineering Program",
      year: "Currently Enrolled",
    },
  ];

  return (
    <section
      id="education"
      className="py-20 bg-gradient-to-br from-gray-900 via-black to-cyan-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12 text-white">
          <FaGraduationCap className="inline-block mb-2 mr-2 text-cyan-400" />
          Education 🎓
        </h2>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-cyan-400/50 transition duration-300"
            >
              {/* Icon */}
              <div className="flex items-center mb-4">{edu.icon}</div>

              {/* Degree */}
              <h3 className="text-xl font-semibold text-cyan-400">{edu.degree}</h3>

              {/* Field */}
              <p className="text-gray-300 mt-1">{edu.field}</p>

              {/* Year / Status */}
              <p className="text-gray-400 text-sm mt-2">{edu.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
