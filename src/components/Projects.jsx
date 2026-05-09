const Projects = () => {
  const projects = [
    {
      title: "Todo List App",
      image:
        "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
      link: "https://avantikapatel123.github.io/TODO-LIST/",
      description:
        "A task management app built using HTML, CSS and JavaScript to add, delete and manage daily tasks 📝.",
    },
    {
      title: "Quiz App",
      image:
        "https://plus.unsplash.com/premium_photo-1678216286021-e81f66761751?q=80&w=923&auto=format&fit=crop",
      link: "https://avantikapatel123.github.io/quiz-app-game/",
      description:
        "An interactive quiz app using JavaScript with score tracking and dynamic questions ❓.",
    },
    {
      title: "Weather App",
      image:
        "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=800&q=80",
      link: "https://weather-app-black-two-31.vercel.app/",
      description:
        "A modern weather application built with React and Tailwind CSS that shows real-time weather data 🌦️.",
    },
    {
      title: "Book Library App",
      image:
       "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
      link: "https://book-library-6nd6.onrender.com",
      description:
        "A full-stack Book Library application built using Python with both frontend and backend, allowing users to add, view, update, and manage books efficiently 📚.",
},
  ];

  return (
    <section
      id="projects"
      className="w-full px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-cyan-900 text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-12">
          My Projects 💻
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl shadow-lg overflow-hidden
                         hover:scale-105 hover:shadow-cyan-400/50
                         transition duration-300
                         flex flex-col h-full"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2 text-cyan-400">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-6 text-sm md:text-base">
                  {project.description}
                </p>

                {/* Button */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2
                             bg-cyan-500 hover:bg-cyan-400
                             text-white font-semibold
                             py-2 px-5 rounded-lg
                             transition duration-300"
                >
                  View Project 🚀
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
