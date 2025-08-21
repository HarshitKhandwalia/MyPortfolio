import { useRef, useEffect } from 'react';
import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const line4Ref = useRef(null);
  const line5Ref = useRef(null);
  const line6Ref = useRef(null);

  useEffect(() => {
    const updateTransform = () => {
      const scrollY = window.scrollY;
      if (line1Ref.current) line1Ref.current.style.transform = `translateX(${scrollY * 0.5}px)`;
      if (line2Ref.current) line2Ref.current.style.transform = `translateX(${scrollY * 0.35}px)`;
      if (line3Ref.current) line3Ref.current.style.transform = `translateX(${scrollY * 0.2}px)`;
      if (line4Ref.current) line4Ref.current.style.transform = `translateX(${scrollY * 0.5}px)`;
      if (line5Ref.current) line5Ref.current.style.transform = `translateX(${scrollY * 0.35}px)`;
      if (line6Ref.current) line6Ref.current.style.transform = `translateX(${scrollY * 0.2}px)`;
    };

    const handleScroll = () => {
      requestAnimationFrame(updateTransform);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const FrontendSkills = ["React", "TailwindCSS", "VITE", "Flutter"];
  const BackendSkills = ["Python", "Django", "REST", "Node.js", "MongoDB"];

  return (
    <RevealOnScroll>
      <section id="about" className="relative bg-black text-white min-h-screen py-20 overflow-hidden">
        {/* Desktop Background Lines */}
        <div className="hidden md:flex absolute top-0 left-0 w-full h-full flex-col items-center justify-center space-y-8 pointer-events-none select-none z-0">
          <div ref={line1Ref} className="text-8xl font-extrabold text-gray-500 uppercase whitespace-nowrap will-change-transform">
            ABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEA <br />BOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTMEABOUTME
          </div>
          <div ref={line2Ref} className="text-8xl font-extrabold text-gray-600 uppercase whitespace-nowrap will-change-transform">
            HARSHITKHANDWALIAHARSHITKHANDWALIAHARSHITKHANDWALIA <br />HARSHITKHANDWALIAHARSHITKHANDWALIAHARSHITKHANDWALIA
          </div>
          <div ref={line3Ref} className="text-8xl font-extrabold text-gray-700 uppercase whitespace-nowrap will-change-transform">
            LESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGO <br /> LESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGOLESSGO
          </div>
        </div>

        {/* Mobile Background Symbols */}
        <div className="md:hidden absolute top-0 left-0 w-full flex flex-col items-center mt-10 space-y-6 pointer-events-none select-none z-0">
          <div ref={line4Ref} className="text-2xl font-bold text-gray-500 uppercase whitespace-nowrap will-change-transform">
           <span className='text-gray-200'>
           x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -   x  -  x  -  x  -  x  <br /><br /></span>     
            ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦<br /><br /> · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · ·
          </div>
          <div ref={line5Ref} className="text-2xl font-bold text-gray-600 uppercase whitespace-nowrap will-change-transform">
          ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ <br /> <br /> ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦<br /><br /> · · · · · · · · · · · <br /><br />· · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · <br /><br />  ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ <br /> <br /> · · · · · · · · · · · <br /><br />· · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · ·  <br /> <br /> ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ <br /> <br />
          </div>
          <div ref={line6Ref} className="text-2xl font-bold text-gray-700 uppercase whitespace-nowrap will-change-transform">
          ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ <br /> <br /> ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦<br /><br /> · · · · · · · · · · · <br /><br />· · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · <br /><br />  ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ <br /> <br /> · · · · · · · · · · · <br /><br />· · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · ·  <br /> <br /> ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ ✷ <br /> <br />
          <span className='text-gray-200'>
           x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -  x  -   x  -  x  -  x  -  x  <br /><br /></span>  
          </div>
        </div>

        {/* Dim Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Foreground Content */}
        <div className="relative z-20 max-w-3xl mx-auto px-4 py-20 space-y-8">
          

          <div className="rounded-xl p-8 border border-white/10  backdrop-blur-sm hover:-translate-y-1 transition-all">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent text-center">
            About Me
          </h2>
            <p className="text-gray-100 mb-6">
              Passionate developer with expertise in building scalable web applications and creating innovative solutions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Frontend */}
              <div className="rounded-xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {FrontendSkills.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div className="rounded-xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {BackendSkills.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/40 hover:text-white hover:shadow transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {/* Education */}
              <div className="p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">📖 Education</h3>
                <ul>
                  <li>
                    <strong>B.Tech in Computer Science with Specialization in AI & ML</strong><br />
                    - G.L. Bajaj (2021–2025)
                  </li>
                </ul>
              </div>

              {/* Achievements */}
              <div className="p-6  rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">🏆 Achievements</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>Won 1st place in Bhashini National Hackathon by Govt. of India</li>
                  <li>1st place in Ideageam 1.0 at Shaheed Sukhdev College</li>
                  <li>Top position in Techathon by Anvitha Club, GLBITM</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
};