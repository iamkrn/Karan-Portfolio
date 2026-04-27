import React from 'react'
import { useState } from 'react';


const Contact = () => {
    const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("karanpartapsingh@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
    <section id="contact" className="pb-32">
          <p className="text-xs text-neutral-600 tracking-widest uppercase mb-3">// Contact</p>
          <h2 className="text-5xl font-extrabold tracking-tight leading-tight mb-5"
            style={{fontFamily:"'Syne',sans-serif"}}>
            Let's build something<br />
            <span className="text-lime-400">great together.</span>
          </h2>
          <p className="text-sm text-neutral-500 leading-loose max-w-sm mb-10">
            Open to freelance projects, internships, and full-time opportunities. Let's talk!
          </p>

          <div className="flex gap-3 flex-wrap mb-14">
            <button onClick={copy}
              className="bg-lime-400 text-[#070707] font-bold text-sm px-7 py-3 rounded-xl hover:opacity-80 transition-opacity"
              style={{fontFamily:"'Syne',sans-serif"}}>
              {copied ? "✓ Copied!" : "Copy Email"}
            </button>
            <a href="https://github.com/iamkrn" target="_blank" rel="noreferrer"
              className="border border-lime-400/30 text-lime-400 font-bold text-sm px-7 py-3 rounded-xl hover:bg-lime-400/5 transition-colors"
              style={{fontFamily:"'Syne',sans-serif"}}>
              GitHub ↗
            </a>
          </div>

          <div className="flex gap-12 flex-wrap">
            {[
              { label: "GitHub",   val: "@iamkrn",              href: "https://github.com/iamkrn", accent: false },
              { label: "Location", val: "Mohali, Punjab, India", href: null, accent: false },
              { label: "Status",   val: "Open to Work",          href: null, accent: true },
            ].map(s => (
              <div key={s.label}>
                <div className="text-xs text-neutral-700 tracking-widest uppercase mb-2">{s.label}</div>
                {s.href
                  ? <a href={s.href} target="_blank" rel="noreferrer"
                      className="text-sm text-neutral-500 hover:text-lime-400 transition-colors no-underline">
                      {s.val} ↗
                    </a>
                  : <span className={`text-sm ${s.accent ? "text-lime-400" : "text-neutral-500"}`}>{s.val}</span>
                }
              </div>
            ))}
          </div>
        </section>
      
    </>
  )
}

export default Contact