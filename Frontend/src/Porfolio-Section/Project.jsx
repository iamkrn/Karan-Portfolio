import React from 'react'

const Project = () => {
    const PROJECTS = [
  {
    num: "01",
    name: "WealthScore.ai",
    tag: "Client Project · In Progress",
    desc: "AI-powered platform that calculates your wealth score intelligently. Complete frontend delivered to client, backend integration underway.",
    tech: ["TypeScript", "React", "Node.js", "MongoDB", "AI"],
    link: "https://github.com/iamkrn",
    featured: true,
  },
  {
    num: "02",
    name: "MERN Ecommerce",
    tag: "Full Stack · Completed",
    desc: "Production-ready ecommerce platform with cart, JWT authentication, product management and order tracking.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    link: "https://github.com/iamkrn",
    featured: false,
  },
  {
    num: "03",
    name: "CRM System",
    tag: "Company Project · Completed",
    desc: "Customer relationship management tool for real business workflows — lead tracking, client data management and team collaboration.",
    tech: ["MERN Stack", "REST API", "Dashboard", "MongoDB"],
    link: "https://immigration-crm-system.vercel.app/",
    featured: false,
  },
];

  return (
    <>
    <section id="projects" className="pb-20">
          <p className="text-xs text-neutral-600 tracking-widest uppercase mb-3">// Selected Work</p>
          <h2 className="text-4xl font-extrabold tracking-tight mb-12"
            style={{fontFamily:"'Syne',sans-serif"}}>
            Things I've <span className="text-lime-400">built.</span>
          </h2>

          <div className="flex flex-col gap-4">
            {PROJECTS.map(p => (
              <a key={p.num} href={p.link} target="_blank" rel="noreferrer"
                className="group block border border-white/[0.07] rounded-2xl p-8 bg-neutral-950 hover:border-lime-400/30 hover:-translate-y-1 transition-all duration-300 no-underline text-inherit">

                {/* Top row */}
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="text-xs text-neutral-700">{p.num}</span>
                    <span className={`text-xs px-3 py-1 rounded-full border font-mono ${
                      p.featured
                        ? "text-lime-400 border-lime-400/25 bg-lime-400/5"
                        : "text-neutral-600 border-white/6"
                    }`}>
                      {p.tag}
                    </span>
                  </div>
                  <span className="text-neutral-700 group-hover:text-lime-400 transition-colors text-lg">↗</span>
                </div>

                {/* Title */}
                <h3 className={`text-2xl font-bold mb-4 ${p.featured ? "text-lime-400" : "text-gray-100"}`}
                  style={{fontFamily:"'Syne',sans-serif"}}>
                  {p.name}
                </h3>

                {/* Desc */}
                <p className="text-sm text-neutral-500 leading-relaxed mb-6 max-w-xl">{p.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {p.tech.map(t => (
                    <span key={t} className="text-xs px-3 py-1 border border-white/[0.07] rounded-md text-neutral-600">
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

    </>
  )
}

export default Project