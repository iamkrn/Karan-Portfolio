import { useState, useEffect } from "react";
import Contact from "../Porfolio-Section/Contact";
import Footer from "../Porfolio-Section/Footer";
import Project from "../Porfolio-Section/Project";
import Hero from "../Porfolio-Section/Hero";
import Skill from "../Porfolio-Section/Skill";
import Navbar from "../Porfolio-Section/Navbar";
import About from "../Porfolio-Section/About";

export default function Portfolio() {
  
  return (
    <div className="bg-[#070707] text-gray-200 min-h-screen font-mono">

      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-175 h-100 bg-lime-400/4 rounded-full blur-3xl pointer-events-none z-0" />

      {/* ── NAV ── */}
      <Navbar/>
      <main className="max-w-4xl mx-auto px-8 relative z-10">

        {/* ── HERO ── */}
        <Hero/>
        {/* DIVIDER */}
        <div className="w-full h-px bg-white/5 my-20" />

        {/* ── ABOUT ── */}
        <About/>
        <div className="w-full h-px bg-white/5 my-20" />

        {/* ── PROJECTS ── */}
        <Project/>
        <div className="w-full h-px bg-white/5 my-20" />

        {/* ── SKILLS ── */}
       <Skill/>
        <div className="w-full h-px bg-white/5 my-20" />

        {/* ── CONTACT ── */}
        <Contact/>
        </main>

      {/* FOOTER */}
      <Footer/>
      
      {/* Marquee keyframe */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      `}</style>
    </div>
  );
}
