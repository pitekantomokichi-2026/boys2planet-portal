
import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Instagram, ArrowRight } from 'lucide-react';
import { X as XIcon, TrendingUp, Users, Star } from 'lucide-react';

const AdminIntro: React.FC = () => {
  return (
    <section className="py-60 relative overflow-hidden bg-white text-black border-t-8 border-purple-600">
      <div className="max-w-[1400px] mx-auto px-10 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          {/* ポートレート */}
          <div className="relative shrink-0 w-full lg:w-[450px]">
             <div className="aspect-[3/4] bg-zinc-100 overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-black/5 shadow-2xl">
               <img src="/images/admin-onma56.webp" className="w-full h-full object-cover" alt="Admin" />
             </div>
             <motion.div 
               animate={{ x: [0, 10, 0] }}
               transition={{ duration: 6, repeat: Infinity }}
               className="absolute -bottom-8 -right-8 w-32 h-32 bg-black text-white flex flex-col items-center justify-center"
             >
               <span className="text-[8px] font-black tracking-[0.5em] uppercase mb-1">Status</span>
               <span className="text-xs font-montserrat font-black text-purple-600 uppercase">Director</span>
             </motion.div>
          </div>

          <div className="flex-1">
            <div className="mb-12">
              <span className="text-purple-600 text-[10px] font-black tracking-[0.6em] uppercase mb-6 block">Management Profile</span>
              <h3 className="text-5xl md:text-7xl font-montserrat font-black tracking-tighter uppercase leading-[0.9] mb-10">ONMA56<br /><span className="text-zinc-200">tomokichi</span></h3>
            </div>
            
            <p className="text-zinc-500 leading-loose mb-12 text-lg font-serif-jp tracking-widest italic-none">
              K-POPサバイバルという一瞬の輝きをアーカイブに。<br />
              BOYS2PLANETが終わっても、154名の続く物語を見守っていきます。
              練習生たちの未来が輝かしいものでありますように。
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-10">
               <div className="flex gap-8">
<a 
  href="https://x.com/onma56" 
  target="_blank" 
  rel="noopener noreferrer"
  className="text-black hover:text-purple-600 transition-all flex items-center gap-3 text-[10px] font-black tracking-widest uppercase"
>
  <XIcon size={16} /> X:TWITTER
</a>

<a 
  href="https://www.instagram.com/onma.56/" 
  target="_blank" 
  rel="noopener noreferrer"
  className="text-black hover:text-purple-600 transition-all flex items-center gap-3 text-[10px] font-black tracking-widest uppercase"
>
  <Instagram size={16} /> Instagram
</a>
               </div>
               <div className="flex-1 h-[1px] bg-black/5 hidden sm:block" />
               <button className="flex items-center gap-6 text-[10px] font-black tracking-[0.4em] uppercase group">
                 Open Inquiry <ArrowRight size={16} className="group-hover:translate-x-3 transition-transform" />
               </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminIntro;
