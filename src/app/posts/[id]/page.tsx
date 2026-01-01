"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Loader2, Calendar } from 'lucide-react';
import { parseWpContent } from '../../../components/WpParser';

const PostDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts/${params.id}?_embed`);
        const data = await response.json();
        setPost(data);
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [params.id]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-zinc-950 text-purple-500">
      <Loader2 className="animate-spin" size={40} />
    </div>
  );

  if (!post) return null;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <main className="pt-[100px] md:pt-[120px]">
        <div className="max-w-[800px] mx-auto px-6 pb-40">
          
          <button onClick={() => router.back()} className="flex items-center gap-2 text-zinc-500 hover:text-white mb-12 group">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black tracking-widest uppercase">Back</span>
          </button>

          <div className="mb-12">
            <div className="text-[10px] font-black text-purple-500 mb-4 tracking-[0.3em] flex items-center gap-2">
              <Calendar size={14} /> {new Date(post.date).toLocaleDateString('ja-JP')}
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight" 
                dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
          </div>

          {/* WordPressの本文表示 */}
          <div className="
            wp-dynamic-content prose prose-invert max-w-none 
            text-[16px] leading-[1.8] text-zinc-300
            [&_iframe]:w-full [&_iframe]:max-w-[560px] [&_iframe]:aspect-video [&_iframe]:rounded-2xl [&_iframe]:my-8
            [&_img]:rounded-2xl [&_img]:my-8
            [&_h2]:text-2xl [&_h2]:font-black [&_h2]:mt-16 [&_h2]:mb-8 [&_h2]:border-l-4 [&_h2]:border-purple-600 [&_h2]:pl-6
          ">
            {parseWpContent(post.content.rendered)}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PostDetailPage;