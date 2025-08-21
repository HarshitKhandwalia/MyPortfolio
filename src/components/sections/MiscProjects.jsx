import { RevealOnScroll } from "../RevealOnScroll";


import React from 'react'

function MiscProjects() {
  return (
    <section id="MiscProjects" className="min-h-screen flex items-center justify-center relative">
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent ">Miscellaneous Projects</h1>
          <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
            A collection of my side projects, showcasing my skills and creativity. Each project is a unique exploration of technology and design.
          </p>



           <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
  <h3 className="text-xl font-bold mb-2">Type a task, smash your goals.</h3>

  <iframe
    src="https://harshitkhandwaliatodo.netlify.app"
    width="100%"
    height="600px"
    title="School Website Demo"
    style={{
      border: "none",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)"
    }}
  ></iframe>
  
</div>


        </div>
      </RevealOnScroll>
    </section>
  )
}

export default MiscProjects
