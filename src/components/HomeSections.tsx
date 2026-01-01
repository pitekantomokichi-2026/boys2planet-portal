import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowRight, Star, X, Calendar, ChevronRight, Search } from 'lucide-react';
// ↓ JSONファイルをインポート (ファイルの場所がsrc/data/trainees.jsonの場合)
import traineeData from '@/data/trainees.json';
import { TraineeDetailModal } from './TraineeGrid';
import { X as XIcon } from 'lucide-react';

// --- サポートコンポーネント ---
export const PageHeader: React.FC<{ title: string; subTitle: string; centered?: boolean }> = ({ title, subTitle, centered }) => (
  <div className={`pt-6 pb-2 border-b border-white/5 mb-6 flex items-baseline gap-4 ${centered ? 'justify-center text-center' : 'text-left'}`}>
    {/* 文字サイズを一段階下げ、高さを抑える */}
    <h1 className="text-3xl md:text-4xl font-montserrat font-black tracking-tighter uppercase leading-none text-white">
      {title}
    </h1>
    
    {/* 区切り線とサブタイトルをシンプルに配置 */}
    <div className="flex items-center gap-3">
      {!centered && <div className="h-3 w-[1px] bg-white/20 hidden md:block" />}
      <p className="text-[10px] font-black text-purple-500 tracking-[0.2em] uppercase whitespace-nowrap">
        {subTitle}
      </p>
    </div>
  </div>
);

const SectionHeader: React.FC<{ title: string; subTitle?: string }> = ({ title, subTitle }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start end", "end start"] });
  
  // 移動範囲を [-50, 50] から [-100, 100] に広げると動きが強調されます
  const x = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <div ref={container} className="mb-4 relative overflow-hidden py-16 px-6 md:px-10">
      {/* 背景の流れる文字：透明度を 0.05 (5%) に上げ、z-0 を指定 */}
      <motion.div 
        style={{ x }} 
        className="absolute top-1/2 -translate-y-1/2 left-0 text-[15vw] font-black text-white/[0.05] uppercase tracking-tighter pointer-events-none whitespace-nowrap leading-none z-0"
      >
        {title} {title} {title}
      </motion.div>

      <div className="relative z-10 text-left">
        <h2 className="text-4xl md:text-6xl font-montserrat font-black tracking-tighter text-white uppercase leading-none">{title}</h2>
        {subTitle && (
          <div className="flex items-center gap-6 mt-4">
            <div className="w-12 h-[2px] bg-purple-600"></div>
            {/* サブタイトルの視認性を上げるために text-zinc-300 に変更 */}
            <span className="text-[14px] font-black text-zinc-200 tracking-[0.5em] uppercase">
              {subTitle}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

const CompactPageHeader: React.FC<{ title: string; subTitle: string }> = ({ title, subTitle }) => {
  return (
    <div className="flex items-baseline gap-4 border-b border-white/10 pb-2 mb-8">
      {/* メインタイトル：サイズを抑え、font-blackで力強く */}
      <h2 className="text-2xl md:text-3xl font-montserrat font-black tracking-tighter text-white uppercase">
        {title}
      </h2>
      
      {/* 縦の仕切り線（おじさんと決めたアクセント） */}
      <div className="w-[1px] h-4 bg-zinc-700"></div>
      
      {/* サブタイトル：横に並べて情報の密度を上げる */}
      <span className="text-[10px] font-black text-zinc-500 tracking-[0.4em] uppercase">
        {subTitle}
      </span>

      {/* 右端に「戻る」を配置してさらに垂直スペースを節約 */}
      <div className="ml-auto">
        <button 
          onClick={() => window.history.back()}
          className="text-[9px] font-black text-zinc-600 hover:text-purple-500 tracking-widest uppercase transition-colors"
        >
          [ BACK ]
        </button>
      </div>
    </div>
  );
};

const FullWidthBanner: React.FC<{ src: string, title: string, onClick: () => void, category?: string }> = ({ src, title, onClick, category }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  return (
    <div ref={ref} onClick={onClick} className="relative w-screen left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] h-[65vh] md:h-[75vh] overflow-hidden cursor-pointer group mb-16">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[140%] -top-[20%]">
        <img src={src} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" alt="" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-[#222222]/30" />
      <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-24 max-w-[1400px] mx-auto w-full">
         <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
           {category && <span className="text-[10px] font-black tracking-[0.8em] text-purple-500 uppercase mb-4 block">{category}</span>}
           <h3 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tighter max-w-4xl uppercase group-hover:text-purple-400 transition-colors" dangerouslySetInnerHTML={{ __html: title }} />
           <div className="mt-8 flex items-center gap-6"><div className="w-10 h-[1px] bg-purple-500 group-hover:w-16 transition-all shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div><span className="text-[9px] font-black tracking-[0.5em] text-purple-400 uppercase">View Archive</span></div>
         </motion.div>
      </div>
    </div>
  );
};

// --- NEWS (WordPress) ---
export const NewsSectionHome: React.FC<{ onNewsClick: (id: string) => void }> = ({ onNewsClick }) => {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(`https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts?categories=36&per_page=4&_embed`)
      .then(res => res.json()).then(data => { setNews(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);
  if (loading) return null;
  const [main, ...subs] = news;
  return (
    <section className="bg-[#222222] py-10 overflow-hidden">
      <SectionHeader title="NEWS" subTitle="最新の動向" />
      {main && <FullWidthBanner src={main._embedded?.['wp:featuredmedia']?.[0]?.source_url || ""} title={main.title.rendered} category="Breaking" onClick={() => onNewsClick(main.id.toString())} />}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        {subs.map((item) => (
          <div key={item.id} className="cursor-pointer group" onClick={() => onNewsClick(item.id.toString())}>
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#2a2a2a] mb-6 border border-white/5">
              <img src={item._embedded?.['wp:featuredmedia']?.[0]?.source_url || ""} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
            </div>
            <span className="text-[9px] text-purple-500 block mb-2 font-black tracking-widest uppercase">{new Date(item.date).toLocaleDateString()}</span>
            <h4 className="text-lg font-black leading-tight text-white group-hover:text-purple-400 transition-colors tracking-tight uppercase line-clamp-2" dangerouslySetInnerHTML={{ __html: item.title.rendered }} />
          </div>
        ))}
      </div>
    </section>
  );
};

// --- BLOG (WordPress) ---
export const BlogPreview: React.FC<{ onBlogClick: (id: string) => void }> = ({ onBlogClick }) => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(`https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts?categories=20&per_page=5&_embed`)
      .then(res => res.json()).then(data => { setBlogs(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);
  if (loading) return null;
  const [main, ...subs] = blogs;
  return (
    <section className="bg-[#222222] py-10 overflow-hidden">
      <SectionHeader title="BLOG" subTitle="最新のログ" />
      {main && <FullWidthBanner src={main._embedded?.['wp:featuredmedia']?.[0]?.source_url || ""} title={main.title.rendered} category="Featured Log" onClick={() => onBlogClick(main.id.toString())} />}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {subs.map((blog) => (
          <div key={blog.id} onClick={() => onBlogClick(blog.id.toString())} className="cursor-pointer group flex gap-6 p-6 bg-[#2a2a2a] border border-white/5 rounded-xl transition-all">
            <div className="w-28 md:w-36 h-28 md:h-36 rounded-xl overflow-hidden shrink-0">
              <img src={blog._embedded?.['wp:featuredmedia']?.[0]?.source_url || ""} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000" alt="" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-[9px] font-black text-purple-500 uppercase tracking-[0.4em] mb-2">{new Date(blog.date).toLocaleDateString()}</span>
              <h4 className="text-lg font-black text-white group-hover:text-purple-400 transition-colors line-clamp-2" dangerouslySetInnerHTML={{ __html: blog.title.rendered }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- GROUPS (WordPress) ---
export const GroupsPreview: React.FC<{ onGroupCta: (id: string) => void }> = ({ onGroupCta }) => {
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(`https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts?categories=38&per_page=20&_embed`)
      .then(res => res.json()).then(data => { setGroups(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);
  if (loading) return null;
  const ald1Index = groups.findIndex(post => post.categories.includes(39));
  const featured = ald1Index !== -1 ? groups[ald1Index] : groups[0];
  const others = groups.filter((_, idx) => (ald1Index !== -1 ? idx !== ald1Index : idx !== 0));

  return (
    <section className="bg-[#222222] py-10 overflow-hidden">
      <SectionHeader title="GROUPS" subTitle="グループアーカイブ" />
      {featured && <FullWidthBanner src={featured._embedded?.['wp:featuredmedia']?.[0]?.source_url || ""} title={featured.title.rendered} category="Official Unit" onClick={() => onGroupCta(featured.id.toString())} />}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {others.map((group, idx) => (
            <motion.div key={group.id} animate={{ y: [0, -15, 0] }} transition={{ duration: 4 + (idx % 3), repeat: Infinity, ease: "easeInOut", delay: idx * 0.2 }} whileHover={{ scale: 1.05, y: -20 }} className={`group cursor-pointer flex flex-col ${idx % 2 === 0 ? '' : 'md:mt-24'}`} onClick={() => onGroupCta(group.id.toString())}>
              <div className="aspect-[3/4] w-full max-w-[200px] mx-auto rounded-2xl overflow-hidden bg-[#2a2a2a] border border-white/10 mb-6 shadow-2xl">
                <img src={group._embedded?.['wp:featuredmedia']?.[0]?.source_url || ""} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000" alt="" />
              </div>
              <h4 className="text-base font-black tracking-tight text-white uppercase text-center group-hover:text-purple-400 transition-colors" dangerouslySetInnerHTML={{ __html: group.title.rendered }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- FINALISTS (JSON連携版) ---
export const FinalRankingHome: React.FC = () => {
  const [selected, setSelected] = useState<any | null>(null);

  // JSONデータから1位〜16位を抽出
  const finalists = (traineeData as any[])
    .filter(t => {
      const r = parseInt(t.rank, 10);
      return r >= 1 && r <= 16;
    })
    .sort((a, b) => parseInt(a.rank, 10) - parseInt(b.rank, 10));

  return (
    <section className="bg-[#222222] py-10 px-6 md:px-10">
      <SectionHeader title="FINALISTS" subTitle="伝説の16名" />
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5">
        {finalists.map((trainee) => (
          <motion.div key={trainee.id} whileHover={{ y: -8, scale: 1.02 }} onClick={() => setSelected(trainee)} className="group cursor-pointer flex flex-col items-center">
            <div className="aspect-[3/4.2] w-full rounded-xl overflow-hidden bg-[#2a2a2a] border border-white/5 mb-3 relative shadow-2xl">
               <img src={trainee.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" alt={trainee.nameJa} />
               <div className="absolute top-2 left-2 px-2 py-0.5 bg-purple-600 rounded text-[9px] font-black text-white italic z-10 shadow-lg">#{trainee.rank}</div>
               <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <h4 className="text-[10px] font-black text-center truncate w-full px-1 text-white group-hover:text-purple-400 transition-colors uppercase">{trainee.nameJa}</h4>
            <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest mt-0.5">{trainee.nameEn}</span>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {selected && <TraineeDetailModal trainee={selected} onClose={() => setSelected(null)} activeImg={0} onSetImg={() => {}} />}
      </AnimatePresence>
    </section>
  );
};

// --- VISUAL ---
export const VideoSectionHome: React.FC = () => {
  // URLではなく「動画ID（末尾の英数字）」のみをリストにします
  const videoIds = [
    "dfEkfIJb5l0", // Hot Summer
    "D9xb88VqpO0", // Jelly Pop
    "5z1DugfqFmA", // Not Alone
    "FI8PKkODGnU"  // Finale
  ];

  return (
    <section className="bg-[#222222] py-10 px-6 md:px-10 border-none">
      <SectionHeader title="FINAL STAGE" subTitle="ファイナルステージ" />
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videoIds.map((id) => (
          <div key={id} className="aspect-video rounded-xl overflow-hidden shadow-xl border border-white/5 bg-black">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${id}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </section>
  );
};