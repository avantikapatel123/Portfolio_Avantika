const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  };

  return (
    <section
      id="contact"
      className="w-full px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-center mb-10 text-white">
          Contact Me
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 p-8 rounded-xl shadow-lg space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block mb-2 text-gray-300">
              Name
            </label>
            <input
              type="text"
              required
              placeholder="Enter your name"
              className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-gray-300">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 text-gray-300">
              Feedback / Message
            </label>
            <textarea
              rows="5"
              required
              placeholder="Write your message..."
              className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-500"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
