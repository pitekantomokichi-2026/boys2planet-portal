"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Loader2, Clock } from 'lucide-react';

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPostDetail = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts/${params.id}?_embed`);
        const data = await response.json();
        
        setPost({
          title: data.title.rendered,
          content: data.content.rendered,
          date: new Date(data.date).toLocaleDateString('ja-JP').replace(/\//g, '.'),
          image: data._embedded?.['wp:featuredmedia']?.[0]?.source_url || "",
          // タグを「注目ポイント」として取得
          tags: data._embedded?.['wp:term']?.[1]?.map((t: any) => t.name) || []
        });
      } catch (error) {
        console.error("Error fetching blog detail:", error);
      } finally {
        setLoading(false);
        window.scrollTo(0, 0);
      }
    };

    if (params.id) fetchPostDetail();
  }, [params.id]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-[#111] text-purple-500">
      <Loader2 className="animate-spin" size={40} />
    </div>
  );

  if (!post) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#111] pb-20">
      
      {/* --- 1. ヘッダー画像エリア（高さを抑えてタイトに） --- */}
      <div className="relative h-[55vh] w-full overflow-hidden">
        {post.image && (
          <img src={post.image} className="w-full h-full object-cover brightness-[0.4]" alt="" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-16 max-w-[1200px] mx-auto">
          {/* 浮遊感のある戻るボタン */}
          <button 
            onClick={() => router.back()} 
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-purple-600 transition-all mb-6 group"
          >
            <ArrowLeft size={18} />
          </button>
          
          <h1 
            className="text-3xl md:text-6xl font-bold text-white mb-2 leading-tight tracking-tighter" 
            dangerouslySetInnerHTML={{ __html: post.title }} 
          />
        </div>
      </div>

      {/* --- 2. メインコンテンツエリア（余白を詰め、左にメタ情報を配置） --- */}
      <div className="max-w-5xl mx-auto px-6 pt-2 flex flex-col md:flex-row gap-8 md:gap-16 text-left">
        
        {/* 左側サイドエリア（注目ポイント） */}
        <aside className="md:w-40 shrink-0">
          <div className="sticky top-24 space-y-6">
            <div>
              <div className="text-[10px] font-black text-zinc-600 tracking-widest uppercase mb-1">Date</div>
              <div className="text-[13px] font-bold text-white font-mono">{post.date}</div>
            </div>

            <div className="flex items-center gap-2 text-[10px] font-black text-zinc-500 tracking-widest uppercase">
              <Clock size={12} /> BLOG POST
            </div>

            {post?.tags?.length > 0 && (
  <div className="pt-4 border-t border-white/5">
    <div className="text-[10px] font-black text-zinc-600 tracking-widest uppercase mb-2">注目ポイント</div>
    <div className="flex flex-wrap gap-2">
      {post.tags.map((tag: string) => (
        <span key={tag} className="text-[11px] font-bold text-purple-400">
          # {tag}
        </span>
      ))}
    </div>
  </div>
)}
          </div>
        </aside>

        {/* 右側：記事本文（14px/Normal/余白詰め） */}
        <div className="flex-1 overflow-hidden">
          <div 
            className="prose prose-invert max-w-none 
              /* 全体フォント: 14px / NORMAL / 落ち着いた白 */
              text-[14px] font-normal text-zinc-300 leading-[1.8]
              
              /* H3見出し: 18px / BOLD / 余白をタイトに */
              [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:text-white [&_h3]:mb-4 [&_h3]:mt-2 [&_h3]:tracking-tight
              
              /* 段落: 下マージンを詰める */
              [&_p]:mb-4 [&_p]:leading-[1.8]
              
              /* STRONG: 紫を禁止し、白の太字へ */
              [&_strong]:font-bold [&_strong]:text-white
              
              /* リンク: 紫 + アンダーライン */
              prose-a:text-purple-400 prose-a:underline hover:text-purple-300 transition-colors
              
              /* 画像: 角丸とマージン調整 */
              prose-img:rounded-2xl prose-img:my-8 shadow-2xl
              
              /* 箇条書きなど */
              prose-li:my-1"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* フッター装飾 */}
          <div className="mt-20 pt-8 border-t border-white/5 flex justify-between items-center opacity-50">
            <span className="text-[10px] font-black tracking-widest uppercase">End of post</span>
            <span className="text-[10px] font-black tracking-[0.4em] uppercase">Boys2Planet Archive</span>
          </div>
        </div>

      </div>
    </motion.div>
  );
}