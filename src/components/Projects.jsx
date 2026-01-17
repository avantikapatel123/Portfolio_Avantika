const Projects = () => {
  const projects = [
    {
      title: "Todo List App",
      image:
        "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
      link: "https://avantikapatel123.github.io/TODO-LIST/",
      description:
        "A task management app built using HTML, CSS and JavaScript to add, delete and manage daily tasks.",
    },
    {
      title: "Login Page",
      image:
        "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=800&q=80",
      link: "https://avantikapatel123.github.io/hackathon-project/",
      description:
        "A responsive login page with form validation and clean UI design.",
    },
    {
      title: "Quiz App",
      image:
        "https://images.unsplash.com/photo-1584697964154-f76aa5f3e5c0?auto=format&fit=crop&w=800&q=80",
      link: "https://avantikapatel123.github.io/quiz-app-game/",
      description:
        "An interactive quiz app using JavaScript with score tracking and dynamic questions.",
    },
    {
      title: "Gemini AI Project",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
      link: "https://your-gemini-ai-project-link.com",
      description:
        "An AI-powered project using Gemini API for smart responses and user interaction.",
    },
  ];

  return (
    <section
      id="projects"
      className="w-full px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-center mb-12 text-white">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl shadow-lg overflow-hidden 
              hover:scale-105 transition duration-300"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg transition duration-300"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
