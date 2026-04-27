import React from 'react'
import { useEffect,useState } from 'react';

const Hero = () => {
        const ROLES = ["MERN Developer", "TypeScript Engineer", "Full Stack Builder", "React Specialist"];

    function TypeWriter({ words }) {
      const [text, setText] = useState("");
      const [wIdx, setWIdx] = useState(0);
      const [cIdx, setCIdx] = useState(0);
      const [del, setDel] = useState(false);
    
      useEffect(() => {
        const word = words[wIdx];
        let t;
        if (!del && cIdx < word.length)        t = setTimeout(() => setCIdx(c => c + 1), 80);
        else if (!del && cIdx === word.length)  t = setTimeout(() => setDel(true), 2000);
        else if (del && cIdx > 0)              t = setTimeout(() => setCIdx(c => c - 1), 45);
        else { setDel(false); setWIdx(i => (i + 1) % words.length); }
        setText(word.slice(0, cIdx));
        return () => clearTimeout(t);
      }, [cIdx, del, wIdx, words]);
    
      return (
        <span className="text-lime-400 font-mono">
          {text}
          <span className="inline-block w-0.5 h-4 bg-lime-400 ml-0.5 align-middle animate-pulse" />
        </span>
      );
    }
    
  return (
    <>
    <section id="home" className="min-h-screen flex flex-col justify-center pt-24">
          {/* Status */}
          <div className="flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
            <span className="text-xs text-neutral-500 tracking-widest">AVAILABLE FOR WORK</span>
          </div>

          {/* Name */}
          <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-tight mb-5"
            style={{fontFamily:"'Syne',sans-serif"}}>
            Hi, I'm<br />
            <span className="text-lime-400">Karanpartap</span><br />
            Singh.
          </h1>

          {/* Typewriter */}
          <div className="flex items-center gap-2 mb-6 text-base">
            <span className="text-neutral-600">// </span>
            <TypeWriter words={ROLES} />
          </div>

          {/* Bio */}
          <p className="text-sm text-neutral-500 leading-relaxed max-w-md mb-12">
            Building production-grade web apps with the MERN stack.
            Currently crafting AI-powered products at{" "}
            <span className="text-neutral-400">5K Web Tech Solutions</span>, Mohali.
          </p>

          {/* CTA */}
          <div className="flex gap-3 flex-wrap">
            <a href="#projects"
              className="bg-lime-400 text-[#070707] font-bold text-sm px-7 py-3 rounded-xl hover:opacity-80 transition-opacity"
              style={{fontFamily:"'Syne',sans-serif"}}>
              View My Work
            </a>
            <a href="#contact"
              className="border border-lime-400/30 text-lime-400 font-bold text-sm px-7 py-3 rounded-xl hover:bg-lime-400/5 transition-colors"
              style={{fontFamily:"'Syne',sans-serif"}}>
              Get In Touch
            </a>
          </div>

          {/* Scroll hint */}
          <div className="flex items-center gap-3 mt-20">
            <div className="w-10 h-px bg-lime-400/20" />
            <span className="text-xs text-neutral-700 tracking-widest">SCROLL TO EXPLORE</span>
          </div>
        </section>

    </>
  )
}

export default Hero