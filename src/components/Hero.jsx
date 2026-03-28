import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const container = useRef();
  const title1Ref = useRef();
  const title2Ref = useRef();
  const subTitleRef = useRef();
  const statsRef = useRef([]);
  const carRef = useRef();
  const blurRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();

    // Initial Load Animation
    tl.from(subTitleRef.current, {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })
    .from([title1Ref.current, title2Ref.current], {
      y: 50,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: 'power4.out',
    }, "-=0.6")
    .from(carRef.current, {
      y: 40,
      opacity: 0,
      scale: 0.95,
      duration: 1.5,
      ease: 'expo.out'
    }, "-=0.8")
    .from(statsRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'back.out(1.7)',
    }, "-=1.0");

    // Scroll-based animation for the visual element (the car image)
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5, // soft interpolation
      }
    });

    scrollTl.to(carRef.current, {
      y: 250,
      scale: 1.15,
      opacity: 0.4,
      ease: 'none',
    }, 0);

    scrollTl.to(blurRef.current, {
      scale: 1.5,
      opacity: 0,
      ease: 'none',
    }, 0);

    scrollTl.to([title1Ref.current, title2Ref.current], {
      y: -150,
      opacity: 0,
      ease: 'none',
      stagger: 0.05
    }, 0);

  }, { scope: container });

  const stats = [
    { value: "58%", label: "Increase in pick up point use" },
    { value: "23%", label: "Decreased in customer phone calls" },
    { value: "27%", label: "Increase in pick up point use" },
    { value: "40%", label: "Decreased in customer phone calls" },
  ];

  return (
    <section ref={container} className="relative w-full h-screen overflow-hidden bg-[#0b0b0b] flex flex-col pt-24 pb-16 px-6 lg:px-20 border-b border-gray-900">
      <div className="z-10 relative flex flex-col items-center justify-start mt-8 md:mt-16 text-center pointer-events-none">
        <h2 ref={subTitleRef} className="text-gray-400 uppercase tracking-[0.3em] text-xs md:text-sm mb-6 font-medium">Introducing the all-new paradigm</h2>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white uppercase leading-[0.9] flex flex-col items-center">
          <span ref={title1Ref} className="tracking-[0.15em] ml-[0.15em] will-change-transform block drop-shadow-2xl">W E L C O M E</span>
          <span ref={title2Ref} className="tracking-[0.15em] ml-[0.15em] will-change-transform block bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mt-2">I T Z F I Z Z</span>
        </h1>
      </div>

      {/* Visual Element */}
      <div className="absolute inset-0 flex items-center justify-center pt-[20vh] md:pt-[10vh] pointer-events-none z-0">
        {/* Glow behind car */}
        <div ref={blurRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[50%] bg-blue-600/30 blur-[120px] rounded-[100%] will-change-transform mix-blend-screen"></div>
        
        <img 
          ref={carRef}
          src="/scroll_car.png" 
          alt="Luxury Car Profile"
          className="w-[90%] md:w-[75%] lg:w-[65%] max-w-[1200px] object-contain will-change-transform drop-shadow-2xl z-10 mix-blend-screen"
        />
      </div>

      <div className="z-20 relative w-full flex flex-col md:flex-row justify-center md:justify-between items-center md:items-end mt-auto gap-8 overflow-hidden pointer-events-none">
        <div className="flex flex-row flex-wrap justify-center md:justify-start gap-6 md:gap-12 w-full max-w-5xl">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              ref={(el) => (statsRef.current[index] = el)}
              className="flex flex-col will-change-transform max-w-[160px] md:max-w-[200px]"
            >
              <span className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">{stat.value}</span>
              <span className="text-[10px] md:text-xs text-gray-500 tracking-widest uppercase font-bold leading-relaxed">{stat.label}</span>
            </div>
          ))}
        </div>
        
        <div className="hidden md:flex flex-col items-center justify-center opacity-50 animate-bounce">
          <span className="text-[10px] tracking-widest text-white uppercase mb-2">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
