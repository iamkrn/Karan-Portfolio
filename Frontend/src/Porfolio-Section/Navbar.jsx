import React from 'react'

const Navbar = () => {
  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#070707]/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-8 py-5 flex justify-between items-center">
          <span className="font-bold text-base text-lime-400" style={{fontFamily:"'Syne',sans-serif"}}>
            KRN<span className="text-white/10">.dev</span>
          </span>
          <div className="flex gap-8">
            {["About", "Projects", "Skills", "Contact"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}
                className="text-xs text-neutral-500 hover:text-lime-400 transition-colors tracking-wide">
                {l}
              </a>
            ))}
          </div>
        </div>
      </nav>

    </>
  )
}

export default Navbar