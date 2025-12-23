import React from "react";
import data from "./data/portifolio.json";
import { Github, Linkedin, Mail, Code, ExternalLink } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen font-sans">
      {/* --- HERO SECTION (Cabeçalho) --- */}
      <header className="py-20 px-6 text-center bg-gradient-to-b from-slate-900 to-slate-800">
        <h1 className="text-5xl font-bold mb-4 text-blue-400">
          {data.profile.name}
        </h1>
        <h2 className="text-2xl text-slate-300 mb-6">{data.profile.role}</h2>
        <p className="max-w-2xl mx-auto text-slate-400 mb-8 text-lg">
          {data.profile.description}
        </p>

        {/* Links Sociais */}
        <div className="flex justify-center gap-6">
          <a
            href={data.profile.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-slate-700 rounded-full hover:bg-blue-600 transition"
          >
            <Github size={24} />
          </a>
          <a
            href={data.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-slate-700 rounded-full hover:bg-blue-600 transition"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:seuemail@email.com"
            className="p-2 bg-slate-700 rounded-full hover:bg-blue-600 transition"
          >
            <Mail size={24} />
          </a>
        </div>
      </header>

      {/* --- SKILLS SECTION (Habilidades) --- */}
      <section className="py-16 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <Code className="text-blue-400" /> Tecnologias
          </h3>
          <div className="flex flex-wrap gap-3">
            {data.skills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-slate-800 rounded-lg text-blue-300 border border-slate-700 hover:border-blue-500 transition cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION (Projetos) --- */}
      <section className="py-16 px-6 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold mb-10">Projetos em Destaque</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.projects.map((project) => (
              <div
                key={project.id}
                className="bg-slate-900 rounded-xl overflow-hidden shadow-lg hover:transform hover:-translate-y-2 transition duration-300 border border-slate-700"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover opacity-80 hover:opacity-100 transition"
                />

                <div className="p-6">
                  <h4 className="text-xl font-bold mb-2 text-white">
                    {project.title}
                  </h4>
                  <p className="text-slate-400 mb-4 text-sm">
                    {project.description}
                  </p>

                  {/* Tags das tecnologias */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techs.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-slate-800 text-blue-300 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm"
                  >
                    Ver Projeto <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-8 text-center text-slate-500 text-sm bg-slate-950">
        <p>
          © {new Date().getFullYear()} {data.profile.name}. Construído com React
          & Tailwind.
        </p>
      </footer>
    </div>
  );
}

export default App;
