const Experience = () => {
  return (
    <section
      id="experience"
      className="w-full px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-center mb-12 text-white">
          Experience
        </h2>

        <div className="space-y-8">
          {/* Experience 1 */}
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-white">
              Life Skills Coordinator
            </h3>
            <p className="text-cyan-400 text-sm mb-3">
              Navgurukul
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                Conducted life skills sessions focusing on communication,
                teamwork, confidence building, and adaptability.
              </li>
              <li>
                Mentored students to improve problem-solving skills and
                professional behavior.
              </li>
              <li>
                Supported students in personal growth and emotional
                well-being through regular interactions.
              </li>
            </ul>
          </div>

          {/* Experience 2 */}
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-white">
              Academic Coordinator
            </h3>
            <p className="text-cyan-400 text-sm mb-3">
              Navgurukul
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                Assisted in managing academic schedules and coordinating
                daily learning activities.
              </li>
              <li>
                Helped students understand technical concepts and supported
                their learning journey.
              </li>
              <li>
                Coordinated between students and mentors to ensure smooth
                academic progress.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
