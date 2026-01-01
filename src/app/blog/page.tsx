"use client";

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Loader2, Calendar } from 'lucide-react';
import Link from 'next/link';
import { PageHeader } from '@/components/HomeSections';

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // パララックス用のスクロール検知
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts?_embed&categories=20&per_page=13');
        const data = await response.json();
        const formatted = data.map((post: any) => ({
          id: String(post.id),
          date: new Date(post.date).toLocaleDateString('ja-JP').replace(/\//g, '.'),
          title: post.title.rendered,
          image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || "https://via.placeholder.com/1920/1080/2a2a2a/ffffff?text=PLANET+BLOG"
        }));
        setPosts(formatted);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-[#222222] text-purple-500">
      <Loader2 className="animate-spin" size={40} />
    </div>
  );

  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <div className="bg-[#222222] min-h-screen overflow-x-hidden">
      {/* --- 1. フィーチャー枠：全幅パララックス --- */}
      {featuredPost && (
        <section className="relative w-full h-[80vh] overflow-hidden">
          <Link href={`/blog/${featuredPost.id}`}>
            <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
              <img 
                src={featuredPost.image} 
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" 
                alt="" 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#222222]" />
            </motion.div>
            
            <div className="absolute inset-0 flex flex-col justify-end pb-20 px-6 md:px-20">
              <div className="max-w-[1400px] mx-auto w-full">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="px-5 py-1.5 bg-purple-600 rounded-full text-[10px] font-black tracking-[0.3em] uppercase text-white mb-6 inline-block shadow-lg">
                    Latest Story
                  </span>
                  <h2 
                    className="text-4xl md:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tighter max-w-4xl drop-shadow-2xl" 
                    dangerouslySetInnerHTML={{ __html: featuredPost.title }} 
                  />
                  <div className="flex items-center gap-4 text-zinc-300 text-xs font-black tracking-widest uppercase">
                    <Calendar size={16} className="text-purple-500" /> {featuredPost.date}
                  </div>
                </motion.div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* --- 2. コンテンツエリア --- */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20">
        <PageHeader title="BLOG" subTitle="管理人雑記" />

        {/* グリッド枠（2件目以降） */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20 mt-16">
          {remainingPosts.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group"
            >
              <Link href={`/blog/${item.id}`}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] mb-8 shadow-2xl">
                  <img 
                    src={item.image} 
                    alt="" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0" 
                  />
                </div>
                <div className="px-2">
                  <div className="text-[10px] font-black text-zinc-500 tracking-[0.3em] uppercase mb-4">
                    {item.date}
                  </div>
                  <h3 
                    className="text-xl md:text-2xl font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-2 leading-tight tracking-tight" 
                    dangerouslySetInnerHTML={{ __html: item.title }} 
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}