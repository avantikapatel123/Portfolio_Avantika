const Achievements = () => {
  const achievements = [
    {
      title: "Life Skill Coordinator",
      description:
        "Coordinated life skill programs to help students develop personal and professional skills 💡.",
      year: "2025",
      certificate: "https://example.com/life-skill",
    },
    {
      title: "AWS Certification",
      description:
        "Completed AWS training and certification, gaining cloud computing expertise ☁️.",
      year: "2025",
      certificate: "https://drive.google.com/file/d/1CiFqJzjA6FnrbjPUJiOvUHLqyEqhmLkJ/view?usp=sharing",
    },
    {
      title: "AVPN",
      description:
        "Participated in AVPN workshop to enhance knowledge in social impact and innovation 🌱.",
      year: "2025",
      certificate: "https://drive.google.com/file/d/1p1T-RVxXkaDrOwqE9jwHRxxDB-b2kUVR/view?usp=sharing",
    },
    {
      title: "NANDI Training",
      description:
        "Completed NANDI training program focused on digital skills and project development ⚡.",
      year: "2026",
      certificate: "https://drive.google.com/file/d/1eU3DcjOgpwUWsaHTqSXCF58UMh_9BlKS/view?usp=sharing",
    },
  ];

  return (
    <section
      id="achievements"
      className="w-full px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-cyan-900 text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-center mb-12 text-cyan-400">
          My Achievements 🏆
        </h2>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achieve, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col h-full hover:scale-105 hover:shadow-cyan-400/50 transition duration-300"
            >
              {/* Achievement Title */}
              <h3 className="text-xl font-semibold mb-2 text-cyan-400">
                {achieve.title}
              </h3>

              {/* Achievement Description */}
              <p className="text-gray-300 mb-4">{achieve.description}</p>

              {/* Footer: Year + Certificate Button */}
              <div className="flex items-center justify-between mt-auto">
                <span className="text-gray-400 font-medium">{achieve.year}</span>

                <a
                  href={achieve.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition"
                >
                  View Certificate 🔗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
