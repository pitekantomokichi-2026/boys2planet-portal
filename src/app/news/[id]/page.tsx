"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Loader2, Calendar, ChevronLeft } from 'lucide-react';

export default function NewsDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPostDetail = async () => {
      try {
        // IDを指定して特定の記事を取得 (_embedでアイキャッチ画像も含める)
        const response = await fetch(`https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts/${params.id}?_embed`);
        if (!response.ok) throw new Error("Post not found");
        const data = await response.json();
        setPost(data);
      } catch (error) {
        console.error("Error fetching post detail:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchPostDetail();
    }
  }, [params.id]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-[#222222] text-purple-500">
      <Loader2 className="animate-spin" size={40} />
    </div>
  );

  if (!post) return (
    <div className="flex justify-center items-center min-h-screen bg-[#222222] text-white italic">
      Post not found.
    </div>
  );

  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const formattedDate = new Date(post.date).toLocaleDateString('ja-JP').replace(/\//g, '.');

  return (
    <div className="bg-[#222222] min-h-screen">
      <div className="max-w-4xl mx-auto px-6 md:px-10 pt-32 pb-40">
        
        {/* 戻るボタン：コンパクトなナビゲーション */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-[10px] font-black tracking-widest uppercase mb-12 group"
        >
          <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to List
        </button>

        <article>
          {/* 記事ヘッダー情報 */}
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6 text-purple-500 text-[11px] font-black tracking-[0.2em] uppercase">
              <div className="flex items-center gap-2">
                <Calendar size={14} />
                {formattedDate}
              </div>
              <span className="text-zinc-700">|</span>
              <span className="px-3 py-0.5 border border-purple-500/30 rounded-full">News</span>
            </div>

            <h1 
              className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-8"
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />

            {/* アイキャッチ画像 */}
            {featuredImage && (
              <div className="relative aspect-[21/9] w-full overflow-hidden rounded-[2rem] my-12 shadow-2xl shadow-black/50">
                <img 
                  src={featuredImage} 
                  alt="" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-transparent opacity-40" />
              </div>
            )}
          </header>

          {/* 記事本文：WordPressのコンテンツをTailwindでスタイリング */}
          <div 
  className="prose prose-invert max-w-none 
    /* 1. 基本サイズを14px、太さをNORMALに固定 */
    text-[14px] font-normal text-zinc-300 leading-[1.8]
    
    /* 2. H3を18pxにして、本文(14px)とハッキリ差をつける */
    [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:text-white [&_h3]:mb-4 [&_h3]:mt-10 [&_h3]:tracking-tight
    
    /* 3. 段落(p)のサイズと太さを14px/NORMALで徹底 */
    [&_p]:text-[14px] [&_p]:font-normal [&_p]:mb-6 [&_p]:leading-[1.8]
    
    /* 4. WordPress由来のspan等の太さを強制解除 */
    [&_span]:!font-normal [&_span]:!text-inherit
    
    /* 5. H2などの他の要素もバランス調整 */
    prose-h2:text-[22px] prose-h2:font-black prose-h2:tracking-tighter prose-h2:mb-6 prose-h2:mt-12
    
    /* 6. 強調(strong)はボテっとならないようsemibold(600) + 紫 */
    [&_strong]:font-semibold 
    
    /* 7. リンク */
    prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline"
  dangerouslySetInnerHTML={{ __html: post.content.rendered }}
/>
        </article>
      </div>
    </div>
  );
}