const Skills = () => {
  const skills = [
    {
      name: "HTML",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg",
      description:
        "HTML is the foundation of web development. I use it to structure web pages and create clean layouts.",
    },
    {
      name: "CSS",
      image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
      description:
        "CSS helps me design beautiful and responsive websites using Flexbox, Grid, and animations.",
    },
    {
      name: "JavaScript",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
      description:
        "JavaScript allows me to add interactivity and dynamic behavior to websites and applications.",
    },
    {
      name: "Reactp",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      description:
        "React helps me build reusable components and fast, scalable single-page applications.",
    },
  ];

  return (
    <section
      id="skills"
      className="w-full px-6 py-20 bg-black text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold mb-12 text-center text-white">
          My Skills 💻
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-gray-800 p-6 rounded-xl shadow-lg 
                hover:shadow-cyan-400/50 hover:bg-gray-900 transition duration-300"
            >
              {/* Image */}
              <img
                src={skill.image}
                alt={skill.name}
                className="w-24 h-24 mb-4 bg-white p-2 rounded-full shadow-md"
              />

              {/* Name */}
              <h3 className="text-xl font-bold mb-2 text-cyan-400">
                {skill.name}
              </h3>

              {/* Description */}
              <p className="text-center text-gray-300 text-sm md:text-base">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
