import React from 'react'
import { useEffect } from 'react';

const Skill = () => {
const SKILLS_PRIMARY = ["React", "TypeScript", "Node.js", "MongoDB", "Express.js"];
const SKILLS_SECONDARY = ["Next.js", "Tailwind CSS", "Redux", "REST APIs", "JWT Auth", "Git", "Docker"];
const MARQUEE_ITEMS = ["React", "TypeScript", "Node.js", "MongoDB", "Express", "Next.js", "Tailwind", "Redux", "JWT", "Docker", "Git", "REST API"];

  return (
    <>
     <section id="skills" className="pb-20">
          <p className="text-xs text-neutral-600 tracking-widest uppercase mb-3">// Tech Stack</p>
          <h2 className="text-4xl font-extrabold tracking-tight mb-10"
            style={{fontFamily:"'Syne',sans-serif"}}>
            Tools I <span className="text-lime-400">work with.</span>
          </h2>

          {/* Primary */}
          <div className="flex flex-wrap gap-3 mb-4">
            {SKILLS_PRIMARY.map(s => (
              <span key={s}
                className="text-xs px-4 py-2 rounded-lg border border-lime-400/30 text-lime-400 bg-lime-400/5 hover:bg-lime-400/10 transition-colors cursor-default">
                {s}
              </span>
            ))}
          </div>

          {/* Secondary */}
          <div className="flex flex-wrap gap-3 mb-12">
            {SKILLS_SECONDARY.map(s => (
              <span key={s}
                className="text-xs px-4 py-2 rounded-lg border border-white/8 text-neutral-500 bg-neutral-950 hover:border-lime-400/30 hover:text-lime-400 transition-colors cursor-default">
                {s}
              </span>
            ))}
          </div>

          {/* Marquee */}
          <div className="overflow-hidden border-t border-b border-white/5 py-4">
            <div className="flex w-max" style={{animation:"marquee 22s linear infinite"}}>
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((t, i) => (
                <span key={i} className="text-neutral-800 text-xs whitespace-nowrap tracking-wide mr-8">
                  {t} <span className="text-lime-400 ml-2">✦</span>
                </span>
              ))}
            </div>
          </div>
        </section>

    </>
  )
}

export default Skill