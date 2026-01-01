"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft, Calendar } from 'lucide-react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';

const GroupDetailContent = () => {
  const params = useParams<{ groupId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const categoryId = params.groupId;
  const groupName = searchParams.get('name') || "Group Detail";

  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!categoryId) return;

    const fetchGroupPosts = async () => {
      setLoading(true);
      try {
        // categoryIdが正しいか確認用
        console.log("Fetching for Category ID:", categoryId);

        const response = await fetch(
          `https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts?_embed&categories=${categoryId}&per_page=20`
        );
        const data = await response.json();
        
        console.log("Fetched Data:", data); // ←ここでデータが空じゃないかチェック

        const formatted = data.map((post: any) => ({
          id: String(post.id),
          date: new Date(post.date).toLocaleDateString('ja-JP').replace(/\//g, '.'),
          title: post.title.rendered,
          image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || "https://via.placeholder.com/800x600/2a2a2a/ffffff?text=NO+IMAGE"
        }));
        
        setPosts(formatted);
      } catch (error) {
        console.error("Error fetching group posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGroupPosts();
  }, [categoryId]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[400px] text-purple-500">
      <Loader2 className="animate-spin" size={40} />
    </div>
  );

  return (
    <div className="max-w-[1400px] mx-auto px-6 pb-40">
      {/* 戻るボタン */}
      <button 
        onClick={() => router.push('/groups')} 
        className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-12 group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-[10px] font-black tracking-widest uppercase">Back to Groups</span>
      </button>

      <div className="mb-20">
        <h2 className="text-5xl md:text-7xl font-black text-white uppercase leading-none">
          {groupName}
        </h2>
        <p className="text-purple-500 text-[10px] font-black tracking-[0.4em] uppercase mt-4">
          Activity Archive
        </p>
      </div>

      {/* 投稿一覧グリッド */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.length > 0 ? (
          posts.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              /* クリックで記事詳細ページへ移動 */
              onClick={() => router.push(`/groups/${categoryId}/posts/${item.id}`)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] mb-6 border border-white/5 bg-zinc-900">
                <img 
                  src={item.image} 
                  alt="" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
              <div className="px-2">
                <div className="text-[10px] font-black text-zinc-500 mb-3 uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={12} /> {item.date}
                </div>
                <h3 
                  className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-2" 
                  dangerouslySetInnerHTML={{ __html: item.title }} 
                />
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-zinc-600 font-black tracking-widest uppercase text-xs">
            No entries found.
          </div>
        )}
      </div>
    </div>
  );
};

export default function GroupDetailPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-[100px] md:pt-[120px]">
      <Suspense fallback={<div className="text-center py-20"><Loader2 className="animate-spin inline" /></div>}>
        <GroupDetailContent />
      </Suspense>
    </div>
  );
}