import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import schoolIcon from "../../assets/ProjectIcons/schoolIcon.png";
import AssetIcon from "../../assets/ProjectIcons/AssetIcon.png";
import investiwise from "../../assets/ProjectIcons/investiwise.png";
import VoiceCart from "../../assets/ProjectIcons/VoiceCart.png";

export const Projects = () => {
  const [flipped, setFlipped] = useState(false);
  const [flipped2, setFlipped2] = useState(false);
  const [flipped3, setFlipped3] = useState(false);
  const [flipped4, setFlipped4] = useState(false);

  return (
    <section id="Projects" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent text-center">
            Featured Projects
          </h2>
          

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
            {/* VoiceCart */}
            <FlipCard
              flipped={flipped4}
              setFlipped={setFlipped4}
              image={VoiceCart}
              title="VoiceCart"
              link="https://bhasini-final-g3et.vercel.app/index.html"
              tech={["Django", "DeepAR SDK", "Python", "Bhashini API"]}
              points={[
                "Enabled voice and text commands in over 10 languages utilizing the Bhashini API, enhancing accessibility.",
                "Integrated 3D product views and live try-on with DeepAR SDK to boost engagement.",
              ]}
            />

            {/* Investiwise */}
            <FlipCard
              flipped={flipped3}
              setFlipped={setFlipped3}
              image={investiwise}
              title="Investiwise"
              link="https://github.com/nikunj9180/investiwise"
              tech={["Django", "LangChain", "Python", "Python-Docx", "HTML", "CSS"]}
              points={[
                "Built an AI bot that scrapes web data and creates detailed equity research reports.",
                "Developed full-stack app using Django and LangChain for backend orchestration.",
                "Exports beautiful DOC and PDF reports with rich formatting.",
              ]}
            />

            {/* Asset Management */}
            <FlipCard
              flipped={flipped2}
              setFlipped={setFlipped2}
              image={AssetIcon}
              title="Asset Management System"
              link="https://github.com/HarshitKhandwalia/Asset-Management-System"
              tech={["Django", "Flutter", "Dart", "Python"]}
              points={[
                "Cross-platform asset tracking solution for Android, iOS, and web using Django backend.",
                "Live synchronization, robust APIs, and scalable infrastructure.",
                "Designed UI for seamless management and reporting of assets.",
              ]}
            />

            {/* School Website */}
            <FlipCard
              flipped={flipped}
              setFlipped={setFlipped}
              image={schoolIcon}
              title="School Website"
              link="https://rajandspublicschool.in/"
              tech={["React", "TailwindCSS"]}
              points={[
                "Developed animated and responsive frontend for a real school website.",
                "Integrated contact forms via EmailJS with real-time validation.",
                "Delivered intuitive UI improving school visibility and engagement.",
              ]}
            />
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

// FlipCard component
const FlipCard = ({ flipped, setFlipped, image, title, points, tech, link }) => (
  <div
    className="w-full md:w-[22rem] min-h-[22rem] md:h-[26rem] p-4 rounded-xl border border-white/10 
               hover:-translate-y-1 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] 
               transition-all perspective cursor-pointer"
    onClick={() => setFlipped(!flipped)}
  >
    <div className={`relative w-full h-full duration-500 transform-style preserve-3d transition-transform ${flipped ? "rotate-y-180" : ""}`}>
      
      {/* Front Side */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat rounded-xl border border-white/10 rotate-y-0 backface-hidden"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute top-2 right-2 text-gray-400 text-xs">🔄 Tap to flip</div>
        <div className="absolute inset-0 bg-black/40 rounded-xl"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white p-6">
          <h3 className="text-xl font-bold text-center">{title}</h3>
        </div>
      </div>

      {/* Back Side */}
      <div className="absolute inset-0 bg-[#111827] text-white rounded-xl border border-white/10 rotate-y-180 backface-hidden p-6 overflow-auto">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <ul className="list-disc list-inside text-gray-300 space-y-2 mb-3">
          {points.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span
              key={index}
              className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
                         hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
            >
              {item}
            </span>
          ))}
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 transition-colors"
        >
          View Project →
        </a>
      </div>
    </div>
  </div>
);