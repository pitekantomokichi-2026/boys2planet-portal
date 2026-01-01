"use client"; // Next.jsのルールとして追加

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// ArrowUpRight 等のアイコンをすべて保持
import { Search, X as XIcon, SlidersHorizontal, UserCheck, Users, Star, TrendingUp, Instagram, Youtube, Play, ChevronRight, ArrowUpRight, Info } from 'lucide-react';

// エイリアス (@/) を使用してパスを解決
import traineesRaw from '@/data/trainees.json';
import { Trainee, Planet, StarRank } from '@/types'; // Enumもインポート
import { PageHeader } from '@/components/HomeSections';
import VotingAnalysis from '@/components/VotingAnalysis';


const safeGet = (val: any): string => {
  if (Array.isArray(val)) return val.length > 0 ? String(val[0]) : "";
  return val ? String(val) : "";
};

const allTrainees: Trainee[] = (traineesRaw as any[]).map(t => {
  const cd = t.custom_data || {};
  return {
    ...t, // ★元のJSONデータをすべて保持（これで custom_data も残ります）
    id: String(t.id),
    nameJa: t.nameJa || "Unknown",
    nameKo: t.nameEn || "", 
    agency: safeGet(cd.agency) || "Unknown",
    birthDate: safeGet(cd.birthday) || "99999999", 
    height: parseInt(safeGet(cd.height)) || 0,
    mbti: safeGet(t.mbti).toUpperCase() || "???", 
    planet: "PLANET",
    currentRank: parseInt(t.rank) || 999,
    isEliminated: safeGet(cd.is_eliminated) === "1",
    images: [t.image],
    activityContent: t.content || "" 
  };
});

type GroupAxis = 'rank' | 'height' | 'birthYear' | 'birthMonth' | 'agency' | 'mbti';

const TraineeGrid: React.FC = () => {
  const [search, setSearch] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedTrainee, setSelectedTrainee] = useState<Trainee | null>(null);
  const [displayAxis, setDisplayAxis] = useState<GroupAxis>('rank');
  const [showOnlySurvivors, setShowOnlySurvivors] = useState(false);

  const processedGroups = useMemo(() => {
    // 1. 絞り込み
    const filtered = allTrainees.filter(t => {
      const matchesSearch = t.nameJa.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = showOnlySurvivors ? !t.isEliminated : true;
      return matchesSearch && matchesStatus;
    });

    // 2. グループ化
    const grouped: { [key: string]: Trainee[] } = {};
    filtered.forEach(t => {
      let key = 'Other';
      if (displayAxis === 'rank') key = 'RANKING';
      else if (displayAxis === 'agency') key = t.agency;
      else if (displayAxis === 'mbti') key = t.mbti;
      else if (displayAxis === 'birthYear') key = `${t.birthDate.substring(0, 4)}年`;
      else if (displayAxis === 'birthMonth') key = `${parseInt(t.birthDate.substring(4, 6))}月`;
      else if (displayAxis === 'height') {
        const h = t.height;
        if (h === 0) key = '不明';
        else {
          const floor = Math.floor(h / 5) * 5;
          key = `${floor}cm 〜`;
        }
      }
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(t);
    });

    // 3. グループ自体の並び替え
    const sortedKeys = Object.keys(grouped).sort((a, b) => {
      if (['height', 'birthYear', 'birthMonth'].includes(displayAxis)) {
        return parseInt(a) - parseInt(b);
      }
      return a.localeCompare(b, 'ja');
    });

    // 4. 各グループ内の並び替え
    const result: { [key: string]: Trainee[] } = {};
    sortedKeys.forEach(k => {
      result[k] = grouped[k].sort((a, b) => {
        // 「順位」表示の時は、グループ内を順位順にする
        if (displayAxis === 'rank') {
          return a.currentRank - b.currentRank;
        }
        // それ以外の表示の時は、グループ内を誕生日順（1995年〜）にする
        return a.birthDate.localeCompare(b.birthDate);
      });
    });
    return result;
  }, [search, showOnlySurvivors, displayAxis]);

  return (
/* TraineesGrid.tsx の return 部分 */
<div className="bg-[#0a0a0a] min-h-screen text-[#F0F0F0] pb-40 font-sans tracking-tight">
  {/* pt-4 を pt-[100px] 程度に変更して、ヘッダーの厚み分だけ下にずらします */}
  <div className="max-w-[1440px] mx-auto px-6 pt-[100px] md:pt-[120px]">
    <PageHeader title="TRAINEES" subTitle="練習生アーカイブ" />

        <div className="sticky top-6 z-50 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-4 bg-[#2d2d2d]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
              <input 
                className="w-full bg-[#1a1a1a] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-[16px] focus:outline-none" 
                placeholder="名前で検索..." value={search} onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <button 
              onClick={() => setShowOnlySurvivors(!showOnlySurvivors)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-[13px] transition-all border ${showOnlySurvivors ? 'bg-green-600/20 border-green-500 text-green-400' : 'bg-white/5 border-white/10 text-white/50'}`}
            >
              {showOnlySurvivors ? <UserCheck size={18} /> : <Users size={18} />}
              <span>{showOnlySurvivors ? '生存者のみ' : '全員表示'}</span>
            </button>

            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)} 
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-[13px] transition-all ${isFilterOpen ? 'bg-white text-black' : 'bg-white/5 border border-white/10'}`}
            >
              <SlidersHorizontal size={18} />
              <span>並び替え</span>
            </button>
          </div>

          <AnimatePresence>
            {isFilterOpen && (
              <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="absolute top-full left-0 right-0 mt-3 bg-[#2d2d2d] border border-white/10 rounded-2xl p-6 shadow-3xl z-40">
                <div className="space-y-4">
                  <p className="text-[11px] font-black text-white/30 tracking-[0.2em] uppercase">Group by</p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { id: 'rank', label: '順位' },
                      { id: 'height', label: '身長' },
                      { id: 'birthYear', label: '生年月日' },
                      { id: 'birthMonth', label: '生まれ月' },
                      { id: 'agency', label: '事務所' },
                      { id: 'mbti', label: 'MBTI' }
                    ].map(a => (
                      <button key={a.id} onClick={() => { setDisplayAxis(a.id as any); setIsFilterOpen(false); }} className={`px-5 py-2.5 rounded-lg text-[14px] font-bold transition-all border ${displayAxis === a.id ? 'bg-purple-600 border-purple-400 text-white' : 'bg-black/20 border-white/5 text-white/50 hover:text-white'}`}>
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-24">
          {Object.entries(processedGroups).map(([title, trainees]) => (
            <section key={title}>
              <div className="flex items-baseline gap-4 mb-2 border-b border-white/5 pb-4">
                <h3 className="text-2xl font-black tracking-tighter text-white/90 uppercase">{title}</h3>
                <span className="text-[14px] font-bold text-white/20 ml-auto">{trainees.length} PERSONS</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-6 gap-y-12">
                {trainees.map(t => (
                  <motion.div key={t.id} whileHover={{ y: -8 }} onClick={() => setSelectedTrainee(t)} className="cursor-pointer group">
                    <div className="relative aspect-[3/4.2] rounded-[1.5rem] overflow-hidden bg-zinc-800 border border-white/10 shadow-xl">
                      <img src={t.images[0]} className={`w-full h-full object-cover transition-all duration-700 ${t.isEliminated ? 'grayscale opacity-30' : 'opacity-90 group-hover:scale-105'}`} alt="" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent" />
                      
                      <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md text-white text-[11px] font-black px-2 py-0.5 rounded border border-white/20">
                        #{t.currentRank}
                      </div>
                      
                      <div className="absolute bottom-5 left-5 right-5">
                        <div className="mb-2">
                          <h4 className="text-[18px] font-black text-white leading-tight uppercase truncate">{t.nameJa}</h4>
                          <p className="text-[11px] font-medium text-white/40 uppercase tracking-wider truncate">{t.nameKo}</p>
                        </div>
                        
                        <div className="flex flex-wrap gap-y-1 gap-x-3 pt-2 border-t border-white/10 text-[12px] font-bold text-white/70">
                          <span>{t.birthDate.substring(0,4)}.{t.birthDate.substring(4,6)}.{t.birthDate.substring(6,8)}</span>
                          <span>{t.height}cm</span>
                          <span className="text-purple-400 font-black">{t.mbti}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedTrainee && <TraineeDetailModal trainee={selectedTrainee} onClose={() => setSelectedTrainee(null)} />}
      </AnimatePresence>

    </div>
  );
};

// --- ここから TraineeDetailModal の開始部分を上書き ---
export const TraineeDetailModal: React.FC<{ trainee: any, onClose: () => void }> = ({ trainee, onClose }) => {
  const [wpContent, setWpContent] = useState<string>("");
  const [latestCustomData, setLatestCustomData] = useState<any>(null);
  const [votingJourney, setVotingJourney] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [categoryPlanet, setCategoryPlanet] = useState<string | null>(null);

  const cd = trainee.custom_data || {};
  
  const getV = (val: any, key?: string) => {
    if (key && latestCustomData && latestCustomData[key] !== undefined) {
      const latestVal = latestCustomData[key];
      return (Array.isArray(latestVal) ? latestVal[0] : latestVal) || "";
    }
    return (Array.isArray(val) ? val[0] : val) || "";
  };

  const planet = categoryPlanet || "---";
  const country = getV(cd.country_ja, 'country_ja') || (getV(cd.country, 'country') === 'korea' ? '韓国' : getV(cd.country, 'country')); 
  const nameJa = trainee.nameJa;
  const nameKo = getV(cd.korean_name, 'korean_name');
  const nameEn = getV(cd.name_en, 'name_en') || trainee.nameEn || trainee.nameKo || "Unknown"; 

  const activityPeriod = getV(cd.activity_period, 'activity_period') || "---";
  const activityLog = getV(cd.activity_log, 'activity_log') || "";
  const rawBirth = getV(cd.birthday, 'birthday') || "";
  const formattedBirth = rawBirth.length === 8 
    ? `${rawBirth.substring(0, 4)}/${rawBirth.substring(4, 6)}/${rawBirth.substring(6, 8)}`
    : rawBirth;

  const overallStarCount = Math.min((getV(cd.star, 'star').match(/★/g) || []).length, 3);

  const missionData = [1, 2, 3, 4, 5, 6].map(num => ({
    type: ["Star Level Test", "Signal Song Test", "1st Mission", "Position Battle", "Concept Battle", "Final Mission"][num-1],
    title: trainee[`mission_${num}_ref`]?.title || getV(cd[`mission_${num}_team`], `mission_${num}_team`),
    star: getV(cd[`mission_${num}_star`], `mission_${num}_star`),
    win: getV(cd[`mission_${num}_win`], `mission_${num}_win`),
    memo: getV(cd[`mission_${num}_memo`], `mission_${num}_memo`)
  }));

  useEffect(() => {
    const fetchAllData = async () => {
      if (!nameEn) return;
      const slug = nameEn.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
      setIsLoading(true);
      
      try {
        const wpResponse = await fetch(`https://tomokichi.net/boysplanet2/wp-json/wp/v2/trainee?slug=${slug}`);
        if (wpResponse.ok) {
          const posts = await wpResponse.json();
          if (posts && posts.length > 0) {
            setWpContent(posts[0].content.rendered);
            setLatestCustomData(posts[0].custom_data);
            const cats = posts[0].categories || [];
            if (cats.includes(3)) setCategoryPlanet('K');
            if (cats.includes(4)) setCategoryPlanet('C');
          }
        }
        
        // ★ 修正ポイント：インポートパスを @/ に変更（これで VotingAnalysis が復活します）
        try {
          const journey = await import(`@/data/${slug}.json`);
          setVotingJourney(journey.default);
        } catch (e) {
          setVotingJourney(null);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAllData();
  }, [nameEn]);

  return (
    /* md:pt-4 を追加して、上の余白だけをさらに小さくする例 */
<div className="fixed inset-0 z-[10000] flex items-start justify-center p-4 md:p-4 pt-2 md:pt-4 overflow-hidden text-left">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-[1400px] mt-[100px] mb-8 h-fit max-h-[calc(100vh-140px)] bg-[#121212] overflow-hidden flex flex-col md:flex-row border border-white/10 shadow-2xl text-[#F0F0F0] rounded-sm transition-all">
        
        <div className="w-full md:w-[380px] shrink-0 bg-[#1a1a1a] p-8 overflow-y-auto border-r border-white/10 custom-scrollbar">
          <div className="flex items-center gap-3 mb-2">
          {planet !== "---" ? (
              <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest border ${planet === 'K' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>Planet {planet}</span>
            ) : <span className="text-white/10 text-[10px] font-black uppercase tracking-widest">Loading...</span>}            
            <span className="text-white/80 text-[12px] font-bold">{country}</span>
          </div>
          
          <h2 className="text-4xl font-black mb-1 tracking-tighter">{nameJa}</h2>
          <div className="flex flex-col mb-2">
            <p className="text-purple-400 font-bold text-lg leading-none mb-1">{nameKo} / {nameEn}</p>
          </div>
          
          <div className="relative mb-6 text-center">
            <img src={trainee.images?.[0] || trainee.image} className="w-full aspect-[3/4] object-cover rounded-sm border border-white/10" alt={nameJa} />
            <div className="flex gap-2 mt-4 justify-center text-purple-500">
              {[...Array(overallStarCount)].map((_, i) => (<Star key={i} size={24} fill="currentColor" />))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-y-6 text-[11px] mb-0 border-b border-white/5 pb-8">
            <div><p className="text-white/60 font-bold uppercase tracking-widest mb-1 text-[9px]">Birth</p><p className="text-[15px] font-bold">{formattedBirth}</p></div>
            <div><p className="text-white/60 font-bold uppercase tracking-widest mb-1 text-[9px]">Height</p><p className="text-[15px] font-bold">{getV(cd.height, 'height')}cm</p></div>
            <div><p className="text-white/60 font-bold uppercase tracking-widest mb-1 text-[9px]">MBTI</p><p className="text-[15px] font-bold text-purple-400 tracking-widest uppercase">{trainee.mbti}</p></div>
            <div><p className="text-white/60 font-bold uppercase tracking-widest mb-1 text-[9px]">Period</p><p className="text-[15px] font-bold">{activityPeriod}</p></div>
            
            {/* ★ Agencyを上に移動 */}
            <div className="col-span-2"><p className="text-white/60 font-bold uppercase tracking-widest mb-1 text-[9px]">Agency</p><p className="text-[15px] font-bold leading-tight">{getV(cd.agency, 'agency')}</p></div>

            {/* ★ Group / Project を一番下に移動 */}
            <div className="col-span-2">
              <p className="text-white/60 font-bold uppercase tracking-widest mb-2 text-[9px]">Group / Project</p>
              {getV(cd.group_name, 'group_name') && getV(cd.group_name, 'group_name') !== "-" ? (
                <div className="bg-white/[0.03] border border-white/10 p-4 rounded-xl flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-purple-400 mb-1 uppercase tracking-widest">Currently In</span>
                    <span className="text-[18px] font-black text-white italic uppercase">{getV(cd.group_name, 'group_name')}</span>
                  </div>
                  <ArrowUpRight size={20} className="text-zinc-500" />
                </div>
              ) : <p className="text-[15px] font-bold text-white/20">---</p>}
            </div>
          </div>

          {activityLog && (
            <div className="bg-purple-900/20 border border-purple-500/20 p-4 rounded-sm">
              <p className="text-purple-400 text-[9px] font-black uppercase tracking-[0.2em] mb-1">Activity Log</p>
              <p className="text-[13px] font-bold text-white/90 leading-relaxed">{activityLog}</p>
            </div>
          )}
        </div>

        <div className="flex-1 bg-[#0a0a0a] p-8 md:p-12 overflow-y-auto relative custom-scrollbar">
          <button onClick={onClose} className="absolute top-8 right-8 text-white/60 hover:text-white z-50"><XIcon size={32} /></button>
          
          <div className="max-w-4xl mx-auto">
            <div className="mb-16">
              {votingJourney ? (
                <VotingAnalysis data={votingJourney} />
              ) : (
                <div className="h-40 flex items-center justify-center border border-dashed border-white/10 rounded-lg">
                  <p className="text-white/20 text-sm italic tracking-widest">LOADING VOTING DATA...</p>
                </div>
              )}
            </div>

            <section>
              <div className="flex items-center gap-3 mb-10">
                <Users className="text-purple-500" size={20} />
                <h4 className="text-[14px] font-black uppercase tracking-widest text-white/90">Activity Timeline</h4>
              </div>

              <div className="relative border-l-2 border-zinc-800 ml-4 md:ml-6 pl-8 space-y-16">
                {(() => {
                  const fullContent = wpContent || "";
                  const parts = fullContent.split("TimelineEnd");
                  const timelineArea = parts[0]; 
                  const adminArea = parts[1] || "";
                  const timelineSections = timelineArea.split(/<hr[^>]*>/);

                  return (
                    <>
                      {timelineSections.map((part, i) => {
                        let displayContent = part;
                        let missionHeader = null;
                        const tempText = part.replace(/<[^>]*>/g, ""); 
                        const missionMatch = tempText.match(/missi?on\s*([1-6])/i);
                        
                        if (missionMatch) {
                          const num = parseInt(missionMatch[1]);
                          const m = missionData[num - 1];
                          if (m) {
                            missionHeader = (
                              <div className="mb-6">
                                <div className="flex items-center gap-3 mb-1">
                                  <span className="text-[10px] font-black text-purple-400 tracking-[0.3em] uppercase">{m.type}</span>
                                  {m.win && m.win !== "なし" && <span className="bg-purple-600 text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">{m.win}</span>}
                                </div>
                                <h3 className="text-2xl font-black text-white tracking-tight mb-2">{m.title || `MISSION ${num}`}</h3>
                                {m.star && <div className="flex gap-0.5 text-yellow-500 mb-3">{(m.star.match(/★/g) || []).map((_, j) => <Star key={j} size={14} fill="currentColor" />)}</div>}
                              </div>
                            );
                            displayContent = part.replace(new RegExp(`(<[^>]*>)?mission\\s*${num}(</[^>]*>)?`, 'gi'), "");
                          }
                        }

                        return (
                          <div key={i} className="relative">
                            <div className={`absolute -left-[41px] md:-left-[43px] top-1 w-5 h-5 rounded-full z-10 border-2 ${missionHeader ? 'bg-purple-600 border-white' : 'bg-zinc-900 border-zinc-700'}`} />
                            {missionHeader}
                            <div 
  className="
    wp-dynamic-content prose prose-invert max-w-none 
    text-[14px] leading-relaxed text-zinc-200
  
    /* 見出し：Editor's Noteと共通の装飾 */
    [&_h3]:text-white [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-10 [&_h3]:mb-4
    [&_h2]:text-white [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-6
  
    /* 動画：左寄せ・最大400px・下の余白を調整 */
    [&_iframe]:w-full [&_iframe]:max-w-[400px] [&_iframe]:block
    [&_iframe]:aspect-video [&_iframe]:rounded-xl [&_iframe]:mb-5
    
    /* 画像：最大400px・左寄せ */
    [&_img]:w-full [&_img]:max-w-[400px] [&_img]:block
    [&_img]:h-auto [&_img]:rounded-xl [&_img]:mb-5
  
    /* 段落：テキストの余白 */
    [&_p]:mb-4 [&_p]:clear-both
  "
  dangerouslySetInnerHTML={{ __html: displayContent }} 
/>
                          </div>
                        );
                      })}

                      {/* ★ 管理者メモ（TimelineEnd以降）の修正デザイン */}
                      {adminArea.trim() && (
                        <div className="relative mt-20">
                          {/* タイムラインの点（丸）と位置を合わせる */}
                          <div className="absolute -left-[41px] md:-left-[43px] top-0 w-5 h-5 rounded-full z-10 border-2 bg-purple-600 border-white shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                          
                          <div className="bg-[#1a1a1a] border border-purple-500/30 rounded-2xl overflow-hidden shadow-2xl">
                            {/* 上部のラベルバー：文字サイズを他のポイントに合わせる */}
                            <div className="bg-purple-600/10 border-b border-purple-500/20 px-6 py-4 flex items-center gap-3">
                              <Info size={18} className="text-purple-400" />
                              <span className="text-[18px] font-black uppercase tracking-tighter text-white">
                                Editor's Note
                              </span>
                            </div>
                            
                            {/* コンテンツ部分：h2などの装飾を有効化し、動画を横幅いっぱいに */}
                            <div className="p-6 md:p-8">
                            <div 
                          className="
                          wp-dynamic-content prose prose-invert max-w-none 
                          text-[14px] leading-relaxed text-zinc-200
                        
                          /* 1. 見出し：左寄せのテキストと相性がいい余白感 */
                          [&_h2]:text-white [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4
                          [&_h3]:text-white [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-3
                        
                          /* 2. 動画：mx-autoを消して左寄せにし、下の余白を少し詰める(mb-8→2) */
                          [&_iframe]:w-full [&_iframe]:max-w-[400px] [&_iframe]:block
                          [&_iframe]:aspect-video [&_iframe]:rounded-xl [&_iframe]:mb-2 [&_iframe]:mt-4
                          
                          /* 3. 画像：同様に左寄せ */
                          [&_img]:w-full [&_img]:max-w-[400px] [&_img]:block
                          [&_img]:h-auto [&_img]:rounded-xl [&_img]:mb-5
                        
                          /* 4. 段落：テキスト同士の間隔 */
                          [&_p]:mb-4 [&_p]:clear-both
                        "
                          dangerouslySetInnerHTML={{ __html: adminArea }} 
                        />
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
// --- ここまで上書きしてください ---

export default TraineeGrid;