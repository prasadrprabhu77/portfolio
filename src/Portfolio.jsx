import React from "react";

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 text-gray-900 p-6 md:p-12">

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="text-center mb-20 pt-10">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-gray-800 drop-shadow-sm">
          Prasad Raghunath Prabhu
        </h1>
        <p className="text-lg md:text-2xl max-w-2xl mx-auto text-gray-700 font-medium">
          Full-Stack Developer skilled in React.js, Node.js, Express, Mongoose,
          and Communication.
        </p>
      </section>

      {/* ---------------- SKILLS SECTION ---------------- */}
      <section className="mb-20">
        <h2 className="text-4xl font-bold mb-10 text-center text-gray-800 drop-shadow-sm">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-10 px-4">
          {/* Frontend */}
          <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
            <h3 className="text-2xl font-semibold mb-3 text-blue-700">
              Frontend
            </h3>
            <p className="text-gray-700">React.js</p>
            <p className="text-gray-700">Tailwind CSS</p>
          </div>

          {/* Backend */}
          <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
            <h3 className="text-2xl font-semibold mb-3 text-blue-700">
              Backend
            </h3>
            <p className="text-gray-700">Node, Express, Mongoose</p>
          </div>

          {/* Other */}
          <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
            <h3 className="text-2xl font-semibold mb-3 text-blue-700">
              Other Skills
            </h3>
            <p className="text-gray-700">Communication Skill</p>
          </div>
        </div>
      </section>

      {/* ---------------- PROJECTS SECTION ---------------- */}
      <section className="mb-20">
        <h2 className="text-4xl font-bold mb-10 text-center text-gray-800 drop-shadow-sm">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10 px-4">

          {/* Habit Tracker Pro */}
          <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100">
            <h3 className="text-2xl font-bold mb-3 text-gray-800">
              Habit Tracker Pro
            </h3>

            <p className="mb-4 text-gray-700 leading-relaxed">
              A productivity tool that helps users build habits, track progress,
              generate AI-powered challenges, and manage streaks efficiently.
            </p>

            <p className="text-sm mb-2 font-semibold text-gray-800">
              Tech Stack: React, Firebase, Redux Toolkit
            </p>

            <p className="text-blue-600 break-all">
              GitHub: https://github.com/prasadrprabhu77/habit-tracker
            </p>
            <p className="text-blue-600 break-all">
              Live Link: https://habit-tracker-zeta-ruby.vercel.app/
            </p>
          </div>

          {/* Payout Automation */}
          <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100">
            <h3 className="text-2xl font-bold mb-3 text-gray-800">
              Payout Automation (Group Project)
            </h3>

            <p className="mb-4 text-gray-700 leading-relaxed">
              A system that automates mentor payouts with role-based
              authentication, secure Firestore storage, and accurate mentor
              revenue calculations.
            </p>

            <p className="text-sm mb-2 font-semibold text-gray-800">
              Tech Stack: React, Node.js, Firebase, Express
            </p>

            <p className="text-blue-600 break-all">
              GitHub: https://github.com/prasadrprabhu77/Payout-Automation/tree/main/my-Payout
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- ABOUT ME ---------------- */}
      <section className="mb-20 max-w-3xl mx-auto text-center px-4">
        <h2 className="text-4xl font-bold mb-6 text-gray-800 drop-shadow-sm">
          About Me
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 bg-white shadow p-6 rounded-2xl border border-gray-100">
          I am Prasad, a passionate Full-Stack Developer who loves building 
          clean, scalable, and user-friendly applications. I enjoy turning 
          ideas into real projects and continuously upgrading my skills through 
          hands-on learning. My goal is to grow into a strong engineer capable 
          of building complete digital products that create real impact.
        </p>
      </section>

      {/* ---------------- CONTACT ---------------- */}
      <section className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-6 text-gray-800 drop-shadow-sm">
          Contact
        </h2>

        <div className="bg-white p-6 max-w-xl mx-auto rounded-2xl shadow-lg border border-gray-100">
          <p className="text-lg text-gray-700 mb-2">Email: prasadrprabhu77@gmail.com</p>
          <p className="text-lg text-gray-700 mb-2">GitHub: https://github.com/prasadrprabhu77 </p>
          <p className="text-lg text-gray-700 mb-2">LinkedIn: https://www.linkedin.com/in/prasad-prabhu-348417251/ </p>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
