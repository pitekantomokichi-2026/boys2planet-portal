"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Clock, ThumbsUp, MessageCircle, TrendingUp, ChevronUp, ChevronDown, Minus, Trophy } from 'lucide-react';
import { RANKING_LIST } from '../../data/rankingConfig'; // パスは環境に合わせて調整してください
import { PageHeader } from '../../components/HomeSections';

const RankingPage: React.FC = () => {
  const [selectedRanking, setSelectedRanking] = useState(RANKING_LIST[RANKING_LIST.length - 1]);
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeKey, setActiveKey] = useState('views');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${selectedRanking.endpoint}&t=${Date.now()}`);
        const json = await res.json();
        setRows(json.rows || []);
      } catch (e) {
        console.error("Fetch error:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedRanking]);

// n: 数値, sizeClass: 数字の大きさ, unitSizeClass: 単位の大きさ
const shortNum = (n: number, sizeClass: string = "text-[12px]", unitSizeClass: string = "text-[10px]") => {
  const unitStyle = `${unitSizeClass} mx-0.5 opacity-60 font-bold leading-none`;

  if (n >= 10000) {
    const man = Math.floor(n / 10000);
    const rest = n % 10000;
    
    return (
      <span className="inline-flex items-baseline tracking-tighter">
        <span className={`${sizeClass} font-black`}>{man}</span>
        <span className={unitStyle}>万</span>
        {rest > 0 && (
          <span className={`${sizeClass} font-black`}>
            {rest.toString().padStart(4, '0')}
          </span>
        )}
      </span>
    );
  }
  
  return <span className={`${sizeClass} font-black`}>{n.toLocaleString()}</span>;
};

  const getSortedRows = () => {
    const sorted = [...rows];
    switch (activeKey) {
      case 'views': return sorted.sort((a, b) => (b.latest.views || 0) - (a.latest.views || 0));
      case 'delta': return sorted.sort((a, b) => (b.delta || 0) - (a.delta || 0));
      case 'eng': return sorted.sort((a, b) => (b.engageScore || 0) - (a.engageScore || 0));
      default: return sorted;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <main className="pt-[100px] md:pt-[120px]">
        <div className="max-w-[1200px] mx-auto px-6 pb-40">
          
          {/* 共通のページヘッダー */}
          <PageHeader title="RANKING" subTitle="パフォーマンス・アーカイブ" centered />

          {/* 1. ミッション選択 */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center mt-8">
            {RANKING_LIST.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedRanking(item)}
                className={`px-6 py-2 rounded-full text-[10px] font-black tracking-widest transition-all border ${
                  selectedRanking.id === item.id 
                    ? 'bg-purple-600 text-white border-purple-600 shadow-[0_0_20px_rgba(147,51,234,0.3)]' 
                    : 'bg-white/5 text-zinc-500 border-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* 2. リストヘッダー / ソート切り替え */}
          <div className="flex flex-col md:flex-row justify-between items-end pb-6 border-b border-white/10 mb-10 gap-6">
            <div className="flex items-end gap-4">
              <div className="p-3 bg-purple-600/10 rounded-2xl mb-1">
                <Trophy className="text-purple-500" size={28} />
              </div>
              <div>
                <div className="flex items-baseline gap-3">
                  <h2 className="text-3xl font-black tracking-tighter text-white uppercase ">
                    {selectedRanking.label}
                  </h2>
                </div>
                <p className="text-zinc-500 text-[10px] font-bold tracking-widest flex items-center gap-2 mt-2 uppercase">
                  <Clock size={12} /> Last Update: {rows[0]?.latest?.ts ? new Date(rows[0].latest.ts).toLocaleString() : '---'}
                </p>
              </div>
            </div>

            <div className="flex bg-zinc-900/80 p-1.5 rounded-2xl border border-white/5 backdrop-blur-md">
              {[
                { key: 'views', label: 'VIEWS' },
                { key: 'delta', label: 'GROWTH' },
                { key: 'eng', label: 'ENGAGE' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveKey(tab.key)}
                  className={`px-5 py-2 rounded-xl text-[10px] font-black tracking-widest transition-all ${
                    activeKey === tab.key ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-600 hover:text-zinc-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. メインリスト */}
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loader"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="py-40 flex flex-col items-center justify-center text-purple-500"
              >
                <Loader2 className="animate-spin mb-4" size={48} />
                <span className="text-[10px] font-black tracking-widest uppercase text-zinc-600">Loading Archive Data...</span>
              </motion.div>
            ) : (
              <motion.div 
                key={selectedRanking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {getSortedRows().map((row, index) => {
                  const trend = row.trend?.toString().toLowerCase();
                  return (
                    <motion.div
                      layout
                      key={row.id}
                      className="group relative flex items-center gap-4 md:gap-10 p-5 bg-zinc-900/40 hover:bg-zinc-800/60 rounded-[2.5rem] border border-white/5 transition-all overflow-hidden"
                    >
                      {/* 順位 */}
                      <div className="w-14 md:w-24 flex flex-col items-center justify-center border-r border-white/5">
                        <span className="text-3xl md:text-5xl font-black  tracking-tighter text-white">#{index + 1}</span>
                        <div className="mt-2">
                          {trend === 'up' && <ChevronUp size={20} className="text-blue-500" />}
                          {trend === 'down' && <ChevronDown size={20} className="text-pink-500" />}
                          {(!trend || trend === 'stay') && <Minus size={20} className="text-zinc-800" />}
                        </div>
                      </div>

                      {/* サムネイル */}
                      <div className="relative w-32 h-20 md:w-56 md:h-32 shrink-0 overflow-hidden rounded-[1.8rem] shadow-2xl">
                        <img src={row.thumb} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      {/* 情報 */}
                      <div className="flex-1 min-w-0">
                      <h3 className="text-xl md:text-3xl font-black text-white truncate mb-1 group-hover:text-purple-400 transition-colors tracking-tighter">
                        {row.performer || row.title}
                      </h3>
                      <p className="text-zinc-500 text-[12px] md:text-xs font-bold tracking-[0.2em] truncate mb-2 opacity-70 uppercase">
                        {row.song || 'Competition Stage'}
                      </p>
                      
                      <div className="flex flex-wrap gap-6 items-center">
                        {/* いいね数 */}
                        <span className="flex items-center gap-1.5 text-zinc-400">
                          <ThumbsUp size={14} className="text-zinc-600" />
                          {/* 数字を12px、万を10pxに指定 */}
                          <span className="flex items-baseline uppercase ">
                            {shortNum(row.latest.likes, "text-[14px]", "text-[10px]")}
                          </span>
                        </span>

                        {/* コメント数 */}
                        <span className="flex items-center gap-1.5 text-zinc-400">
                          <MessageCircle size={14} className="text-zinc-600" />
                          <span className="flex items-baseline uppercase ">
                            {shortNum(row.latest.comments, "text-[14px]", "text-[10px]")}
                          </span>
                        </span>

                        {/* 増加率（/DAY） */}
                        {row.delta > 0 && (
                          <span className="bg-purple-500/10 text-purple-400 px-2.5 py-1 rounded-lg flex items-center gap-1.5 border border-purple-500/20">
                            <TrendingUp size={14} />
                            <span className="flex items-baseline font-black uppercase">
                              {/* 数字を12px、万を10pxに指定 */}
                              +{shortNum(row.delta, "text-[16px]", "text-[10px]")}
                              <span className="text-[10px] ml-0.5 opacity-80">/DAY</span>
                            </span>
                          </span>
                        )}
                      </div>
                    </div>

                      {/* 再生数（デスクトップ） */}
                      <div className="pr-10 text-right hidden lg:block">
                        <div className="text-4xl font-black text-white tracking-tighter leading-none mb-2 tabular-nums">
                          {/* ここでは大きなサイズを指定！単位も少し大きく（例: 14px） */}
                          {shortNum(row.latest.views, "text-4xl", "text-[14px]")}
                        </div>
                        <div className="text-[10px] font-black text-zinc-600 tracking-[0.3em] uppercase">Total Views</div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default RankingPage;