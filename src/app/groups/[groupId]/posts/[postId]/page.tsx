"use client";

import React, { useEffect, useState } from "react";
import { Loader2, ArrowLeft, Calendar } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

export default function PostPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { groupId, postId } = useParams<{ groupId: string; postId: string }>();

  const groupName = searchParams.get("name") || "Group Detail";

  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!postId) return;

    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts/${postId}?_embed`
        );
        const data = await res.json();
        setPost(data);
      } catch (e) {
        console.error("Error fetching post:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-zinc-950 text-purple-500">
        <Loader2 className="animate-spin" size={40} />
      </div>
    );
  }

  // WPがエラー返す場合もあるのでガード
  if (!post || post?.code) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white pt-[100px] md:pt-[120px]">
        <div className="max-w-[900px] mx-auto px-6 pb-40">
          <button
            onClick={() => router.push(`/groups/${groupId}`)}
            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-10"
          >
            <ArrowLeft size={18} />
            <span className="text-[10px] font-black tracking-widest uppercase">Back</span>
          </button>

          <div className="text-zinc-400">Post not found.</div>
        </div>
      </div>
    );
  }

  const title = post?.title?.rendered ?? "";
  const date = post?.date
    ? new Date(post.date).toLocaleDateString("ja-JP").replace(/\//g, ".")
    : "";

  const image =
    post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    "https://via.placeholder.com/1200x675/2a2a2a/ffffff?text=NO+IMAGE";

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <main className="pt-[100px] md:pt-[120px]">
        <div className="max-w-[900px] mx-auto px-6 pb-40">
          {/* 戻る */}
          <button
            onClick={() => router.push(`/groups/${groupId}?name=${encodeURIComponent(groupName)}`)}
            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-10 group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black tracking-widest uppercase">
              Back to {groupName}
            </span>
          </button>

          {/* 見出し */}
          <div className="mb-8">
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
              <Calendar size={12} /> {date}
            </div>
            <h1
              className="mt-3 text-3xl md:text-5xl font-black tracking-tighter"
              dangerouslySetInnerHTML={{ __html: title }}
            />
          </div>

          {/* アイキャッチ */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/5 bg-zinc-900 mb-10">
            <img src={image} alt="" className="w-full h-full object-cover" />
          </div>

          {/* 本文 */}
          <article
            className="prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post?.content?.rendered ?? "" }}
          />
        </div>
      </main>
    </div>
  );
}