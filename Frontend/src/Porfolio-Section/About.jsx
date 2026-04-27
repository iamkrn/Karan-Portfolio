import React from 'react'

const About = () => {
  return (
    <>
    <section id="about" className="pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <p className="text-xs text-neutral-600 tracking-widest uppercase mb-3">// About Me</p>
              <h2 className="text-4xl font-extrabold leading-tight tracking-tight mb-7"
                style={{fontFamily:"'Syne',sans-serif"}}>
                Developer who ships{" "}
                <span className="text-lime-400">real products.</span>
              </h2>
              <p className="text-sm text-neutral-500 leading-loose mb-4">
                I'm a Full Stack Developer from Mohali, India with 3 months of hands-on experience building real client projects using the MERN stack with TypeScript.
              </p>
              <p className="text-sm text-neutral-500 leading-loose">
                Currently interning at 5K Web Tech Solutions where I've already delivered a complete frontend for a client's AI-powered web app.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "3+",   label: "Projects Shipped" },
                { val: "97%",  label: "TypeScript Code" },
                { val: "3mo",  label: "Experience" },
                { val: "MERN", label: "Core Stack" },
              ].map(s => (
                <div key={s.label} className="border border-white/[0.07] rounded-2xl p-6 bg-neutral-950">
                  <div className="text-3xl font-extrabold text-lime-400 leading-none mb-2"
                    style={{fontFamily:"'Syne',sans-serif"}}>
                    {s.val}
                  </div>
                  <div className="text-xs text-neutral-600 uppercase tracking-wide">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

    </>
  )
}

export default About