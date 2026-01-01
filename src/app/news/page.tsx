"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PageHeader } from '@/components/HomeSections';

export default function NewsPage() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts?_embed&categories=36&per_page=12');
        const data = await response.json();
        
        const formatted = data.map((post: any) => ({
          id: String(post.id),
          date: new Date(post.date).toLocaleDateString('ja-JP').replace(/\//g, '.'),
          title: post.title.rendered,
          image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || "https://via.placeholder.com/800x600/2a2a2a/ffffff?text=NEWS+IMAGE"
        }));
        
        setNews(formatted);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return (
    // ローディング中も背景を黒く維持
    <div className="flex justify-center items-center min-h-screen bg-[#222222] text-purple-500">
      <Loader2 className="animate-spin" size={40} />
    </div>
  );

  return (
    // 1. ここに bg-[#222222] と min-h-screen を追加して背景を黒に固定します
    <div className="bg-[#222222] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-32 pb-40">
        <PageHeader title="LATEST NEWS" subTitle="最新ニュース" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {news.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <Link href={`/news/${item.id}`}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] mb-6">
                  <img 
                    src={item.image} 
                    alt="" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6">
                    <span className="px-4 py-1 bg-purple-600 rounded-full text-[10px] font-black tracking-widest uppercase text-white">
                      News
                    </span>
                  </div>
                </div>

                <div className="px-2">
                  <div className="flex items-center gap-3 text-zinc-500 text-[10px] font-black tracking-widest uppercase mb-3">
                    <Calendar size={12} />
                    {item.date}
                  </div>
                  <h3 
                    className="text-xl md:text-2xl font-bold text-white group-hover:text-purple-400 transition-colors leading-tight line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                  <div className="mt-6 flex items-center gap-2 text-zinc-600 group-hover:text-white transition-all text-[10px] font-black tracking-widest uppercase">
                    Read Details <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}