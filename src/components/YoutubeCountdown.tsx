"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function YoutubeCountdown() {
  const [views, setViews] = useState<number | null>(null);
  const VIDEO_ID = 'aLBo0oJqBXI';
  const GOAL = 10000000;

  useEffect(() => {
    fetch('/api/youtube')
      .then(res => res.json())
      .then(data => setViews(data.views));
  }, []);

  if (views === null) return null;

  const remaining = Math.max(0, GOAL - views);
  const progress = Math.min(100, (views / GOAL) * 100);

  return (
    <div className="bg-[#222222] w-full py-12"> {/* 背景色を固定 */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-black/40 border border-purple-500/30 rounded-3xl p-6 md:p-10 backdrop-blur-xl relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12">
            
            {/* サムネイルエリア */}
            <div className="w-full lg:w-1/3 shrink-0">
              <a 
                href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block relative group aspect-video rounded-xl overflow-hidden border border-white/10"
              >
                <img 
                  src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`} 
                  alt="YouTube Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <div className="w-0 h-0 border-y-[8px] border-y-transparent border-l-[12px] border-l-white ml-1" />
                  </div>
                </div>
              </a>
              <p className="text-[10px] text-zinc-500 mt-3 text-center tracking-widest uppercase">Click to Play Music Video</p>
            </div>

            {/* カウントダウンエリア */}
            <div className="w-full lg:flex-1 text-center lg:text-left">
              <h2 className="text-purple-400 font-black tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4">Road to 10 Million Views</h2>
              
              <div className="mb-6">
                <span className="text-zinc-400 text-sm md:text-xl font-light mr-4">あと</span>
                <span className="text-5xl md:text-7xl font-black text-white tracking-tighter tabular-nums">
                  {remaining.toLocaleString()}
                </span>
                <span className="text-zinc-400 text-sm md:text-xl font-light ml-4">回</span>
              </div>

              {/* 進捗バー */}
              <div className="relative pt-2">
                <div className="flex justify-between text-[10px] font-bold text-zinc-500 mb-2 tracking-widest uppercase">
                  <span>Current: {views.toLocaleString()}</span>
                  <span>Goal: 10M</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}