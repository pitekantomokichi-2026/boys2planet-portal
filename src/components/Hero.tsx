
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onCta: (link: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onCta }) => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 1000], ["0%", "20%"]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className="relative h-screen w-full bg-[#222222] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y: bgY }} className="w-full h-full relative">
          <img 
            src="/images/hero-main2.webp"   
            className="w-full h-full object-cover brightness-[0.8]"
            alt="Main Visual" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#222222]/40 via-transparent to-[#222222]" />
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="relative z-10 w-full h-full flex flex-col justify-center items-center text-center px-10 text-white"
      >
        <span className="text-purple-500 text-xs font-bold tracking-[1.5em] uppercase mb-10 block">
          Archive Portal
        </span>
        
        <div className="mb-10">
          <h1 className="text-6xl md:text-8xl font-montserrat font-black leading-none uppercase tracking-tighter mb-4">
            BOYS<span className="text-purple-600">2</span>PLANET
          </h1>
          <div className="w-20 h-[1px] bg-white mx-auto opacity-30" />
        </div>

        <p className="max-w-xl text-sm md:text-lg tracking-[0.4em] leading-loose mb-16 font-light">
          惑星の重力を超えて<br />少年たちが描いた夢の軌跡
        </p>

        <button 
          onClick={() => onCta('trainees')}
          className="group flex items-center gap-6 bg-white text-black px-12 py-6 text-xs font-black tracking-[0.4em] uppercase hover:bg-purple-600 hover:text-white transition-all shadow-2xl"
        >
          Access Trainees <ArrowRight size={18} className="group-hover:translate-x-3 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
