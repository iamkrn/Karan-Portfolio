import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className="border-t border-white/5 py-6 px-8">
        <div className="max-w-4xl mx-auto flex justify-between items-center flex-wrap gap-3">
          <span className="text-xs text-neutral-700">
            © 2025 <span className="text-neutral-500">Karanpartap Singh</span>
          </span>
          <span className="text-xs text-neutral-700">
            Built with <span className="text-lime-400">React + Tailwind</span>
          </span>
        </div>
      </footer>

    </>
  )
}

export default Footer