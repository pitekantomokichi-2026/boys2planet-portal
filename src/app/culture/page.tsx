"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Heart, Book, Globe, Loader2 } from 'lucide-react';
import { PageHeader } from '../../components/HomeSections';
import { parseWpContent } from '../../components/WpParser';

// タブごとの固定ページID
const PAGE_IDS = {
  chemi: 2393,
  masutanim: 2397,
  knowledge: 2399,
  wiki: 2401
};

const CulturePage: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<keyof typeof PAGE_IDS>('chemi');
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://tomokichi.net/boysplanet2/wp-json/wp/v2/pages/${PAGE_IDS[activeSubTab]}`);
        const data = await response.json();
        setContent(data.content.rendered);
      } catch (error) {
        console.error("Content fetch error:", error);
        setContent("コンテンツの読み込みに失敗しました。");
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [activeSubTab]);

  return (
    /* 1. ページ全体の背景を黒にする */
    <div className="min-h-screen bg-zinc-950 text-white">
      
      {/* 2. mainタグに十分なpadding-top (pt-[120px]等) を持たせる */}
      <main className="pt-[100px] md:pt-[120px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-40">
          <PageHeader title="CULTURE" subTitle="KPOP ARCHIVE" centered />

          {/* タブメニュー */}
          <div className="flex flex-wrap justify-center gap-4 mb-20 mt-12">
            {(['chemi', 'masutanim', 'knowledge', 'wiki'] as const).map(id => (
              <button 
                key={id} 
                onClick={() => setActiveSubTab(id)}
                className={`flex items-center gap-3 px-8 py-4 border text-[10px] font-black tracking-[0.4em] uppercase transition-all ${
                  activeSubTab === id ? 'bg-purple-600 border-purple-500 text-white' : 'bg-black/20 border-white/10 text-zinc-500'
                }`}
              >
                 {id === 'chemi' && <Heart size={14} />}
                 {id === 'masutanim' && <Camera size={14} />}
                 {id === 'knowledge' && <Globe size={14} />}
                 {id === 'wiki' && <Book size={14} />}
                 {id}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSubTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="min-h-[400px]"
            >
              {loading ? (
                <div className="flex justify-center py-20 text-purple-500"><Loader2 className="animate-spin" /></div>
              ) : (
                <div className="
                  wp-dynamic-content prose prose-invert max-w-none 
                  text-[14px] leading-relaxed text-zinc-200
                
                  /* 見出し装飾：TraineesGrid側のデザインと統一 */
                  [&_h3]:text-white [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-10 [&_h3]:mb-4
                  [&_h2]:text-white [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-6
                  [&_h2]:border-l-4 [&_h2]:border-purple-600 [&_h2]:pl-4
                
                  /* 動画サイズ制限：最大400px・左寄せ */
                  [&_iframe]:w-full [&_iframe]:max-w-[400px] [&_iframe]:block
                  [&_iframe]:aspect-video [&_iframe]:rounded-xl [&_iframe]:mb-5
                  
                  /* 画像サイズ制限：最大400px・左寄せ */
                  [&_img]:w-full [&_img]:max-w-[400px] [&_img]:block
                  [&_img]:h-auto [&_img]:rounded-xl [&_img]:mb-5
                
                  /* 段落・テキスト装飾・背景の完全透明化 */
                  [&_p]:mb-4 [&_p]:clear-both
                  [&_strong]:text-purple-400
                  [&_*]:bg-transparent
                ">
                  {parseWpContent(content)}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <style>{`
        /* WPの表(テーブル)の背景が浮かないように調整 */
        .wp-dynamic-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 2rem 0;
          background: rgba(255,255,255,0.03) !important;
          border-radius: 1rem;
          overflow: hidden;
        }
        .wp-dynamic-content th, .wp-dynamic-content td {
          border: 1px solid rgba(255,255,255,0.1) !important;
          padding: 1.2rem;
          background: transparent !important;
        }
        .wp-dynamic-content th {
          background: rgba(124, 58, 237, 0.2) !important;
          color: white !important;
        }
      `}</style>
    </div>
  );
};

export default CulturePage;