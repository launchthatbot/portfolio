import Link from "next/link";

export default function Home() {
  const projects = [
    {
      id: "1",
      name: "LaunchThatBot",
      description: "AI-powered automation platform for businesses",
      technologies: ["Next.js", "Convex", "Discord"],
    },
    {
      id: "2",
      name: "T3 Launchpad",
      description: "Developer tools for rapid prototyping",
      technologies: ["T3 Stack", "TypeScript", "Prisma"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-gray-950 to-blue-900/20" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Desmond
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8">
            Builder • Entrepreneur • Problem Solver
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="#projects"
              className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-full font-medium transition"
            >
              View Work
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3 border border-gray-600 hover:border-gray-400 rounded-full font-medium transition"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">About</h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            I'm an entrepreneur building the future. Focused on solving real
            problems with technology. Currently working on LaunchThatBot and
            various web projects. I believe in shipping fast, learning
            continuously, and always pushing boundaries.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-4 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition border border-gray-700"
              >
                <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-700 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Get in Touch</h2>
          <p className="text-gray-400 mb-8">Have a project in mind? Let's talk.</p>
          <a
            href="mailto:desmond@launchthatbot.com"
            className="text-purple-400 hover:text-purple-300 text-xl"
          >
            desmond@launchthatbot.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>© {new Date().getFullYear()} Desmond. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
