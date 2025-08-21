import { useRef, useEffect } from 'react';

export default function AboutMeParallax() {
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);

  useEffect(() => {
    let animationFrameId;

    const handleScroll = () => {
      const scrollY = window.scrollY;

      animationFrameId = requestAnimationFrame(() => {
        if (line1Ref.current) {
          line1Ref.current.style.transform = `translateX(${scrollY * 0.5}px)`;
        }
        if (line2Ref.current) {
          line2Ref.current.style.transform = `translateX(${scrollY * 0.35}px)`;
        }
        if (line3Ref.current) {
          line3Ref.current.style.transform = `translateX(${scrollY * 0.2}px)`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative h-screen bg-black text-white overflow-hidden flex items-center justify-center">
      {/* Background Lines */}
      <div className="absolute inset-0 flex flex-col items-start justify-center space-y-8 pl-4 pointer-events-none select-none">
        <div
          ref={line1Ref}
          className="text-8xl font-extrabold text-gray-700 uppercase whitespace-nowrap will-change-transform"
        >
          ABOUT ME ABOUT ME ABOUT ME ABOUT ME ABOUT ME
        </div>
        <div
          ref={line2Ref}
          className="text-8xl font-extrabold text-gray-700 uppercase whitespace-nowrap will-change-transform"
        >
          ABOUT ME ABOUT ME ABOUT ME ABOUT ME ABOUT ME
        </div>
        <div
          ref={line3Ref}
          className="text-8xl font-extrabold text-gray-700 uppercase whitespace-nowrap will-change-transform"
        >
          ABOUT ME ABOUT ME ABOUT ME ABOUT ME ABOUT ME
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 text-center">
        <h1 className="text-5xl md:text-6xl font-bold">
          <span className="text-white">Harshit Khandwalia</span>{' '}
          
        </h1>
        <p className="mt-4 text-gray-300">Frontend Developer | Game Dev | Designer</p>
      </div>
    </section>
  );
}