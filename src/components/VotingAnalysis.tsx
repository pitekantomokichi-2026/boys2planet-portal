"use client";

import React, { useState, memo, useEffect } from 'react';

interface VotingStep {
  label: string;
  rank: number | null;
  diff: string;
  total: number;
  k_votes: number | null;
  k_rank: number | null;
  g_votes: number | null;
  g_rank: number | null;
  benefit: number;
}

interface VotingAnalysisProps {
  data: VotingStep[] | null;
}

const VotingAnalysis = memo(({ data }: VotingAnalysisProps) => {
  // 1. データがない場合
  if (!data || data.length === 0) {
    return (
      <div className="w-full bg-black text-white font-sans select-none p-0">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-6 h-5 text-[#A179FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M3 17l6-6 4 4 8-8M17 7h4v4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h2 className="text-base font-bold tracking-tight uppercase">RANK & VOTING ANALYSIS</h2>
        </div>
        <div className="border border-dashed border-white/50 rounded-xl bg-white/20 py-12 flex flex-col items-center justify-center">
          <p className="text-zinc-100 text-base font-bold tracking-widest uppercase mb-2">No Voting Data</p>
          <p className="text-zinc-300 text-sm font-medium">81位以下の練習生は順位データが公開されていません</p>
        </div>
      </div>
    );
  }

  // 2. ステートをコンポーネント内に閉じる（これでYouTube動画が消えない）
  const [selectedStep, setSelectedStep] = useState(data.length - 1);

  useEffect(() => {
    setSelectedStep(data.length - 1);
  }, [data]);

  const current = data[selectedStep];
  const hasRank = current.rank !== null;
  const isDebutZone = hasRank && (current.rank as number) <= 8;

  const getDiffColor = (diff: string) => {
    if (diff.includes('↑')) return 'border-emerald-500 text-emerald-400 bg-emerald-500/10';
    if (diff.includes('↓')) return 'border-red-500 text-red-400 bg-red-500/10';
    return 'border-zinc-500 text-zinc-300 bg-zinc-500/10';
  };

  const displayLabel = (label: string) => label.replace('回生存者発表式', '生存発表');

  return (
    <div className="w-full bg-black text-white font-sans select-none p-4">
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-6 h-5 text-[#A179FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M3 17l6-6 4 4 8-8M17 7h4v4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <h2 className="text-base font-bold tracking-tight uppercase">RANK & VOTING ANALYSIS</h2>
      </div>

      <div className="flex border border-white/10 rounded-xl overflow-x-auto no-scrollbar mb-3 bg-[#111111] w-full shadow-inner">
        {data.map((item, i) => {
          const isSelected = selectedStep === i;
          return (
            <button
              key={i}
              onClick={() => setSelectedStep(i)}
              className={`flex-1 min-w-[70px] flex flex-col items-center justify-center py-4 border-r border-white/10 last:border-0 transition-all cursor-pointer
                ${isSelected ? 'bg-[#7351A8]' : 'hover:bg-white/5 bg-[#151515]'}
              `}
            >
              <span className={`text-[9px] font-bold uppercase tracking-tighter mb-1 ${isSelected ? 'text-white' : 'text-zinc-400'}`}>
                {displayLabel(item.label)}
              </span>
              <div className="flex items-baseline leading-none">
                <span className={`text-sm font-bold ${isSelected ? 'text-white' : (item.rank && item.rank <= 8 ? 'text-pink-400' : 'text-zinc-100')}`}>
                  {item.rank || '-'}
                </span>
                {item.rank && <span className={`text-[9px] font-bold ml-0.5 ${isSelected ? 'text-white/70' : 'text-zinc-500'}`}>th</span>}
              </div>
            </button>
          );
        })}
      </div>

      <div className={`border rounded-xl bg-[#0F0F0F] w-full py-5 flex justify-center px-6 transition-all duration-300 ${isDebutZone ? 'border-pink-500/40 shadow-[0_0_25px_rgba(236,72,153,0.1)]' : 'border-white/10'}`}>
        <div className="flex items-center flex-wrap md:flex-nowrap gap-5 w-full max-w-[1000px]">
          <div className="flex flex-col items-center shrink-0 w-[110px] relative"> 
            <div className="flex gap-1.5 mb-1.5 whitespace-nowrap">
              <span className="bg-[#7351A8] text-[10px] font-bold px-2 py-0.5 rounded text-white uppercase text-center min-w-[55px]">{current.label}</span>
              <span className={`border text-[10px] font-black px-2 py-0.5 rounded ${getDiffColor(current.diff)}`}>{current.diff}</span>
            </div>
            <div className="relative flex items-baseline leading-none justify-center w-full">
              {isDebutZone && <div className="absolute inset-0 bg-pink-500/10 blur-2xl rounded-full scale-150" />}
              <span className={`relative text-4xl font-black tracking-tighter ${isDebutZone ? 'text-pink-400 drop-shadow-[0_0_10px_rgba(236,72,153,0.3)]' : 'text-white'}`}>{current.rank || '-'}</span>
              {current.rank && <span className="relative text-[12px] font-bold text-zinc-400 ml-0.5 lowercase">th</span>}
            </div>
          </div>

          <div className="flex flex-col shrink-0">
            <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-1">TOTAL VOTES</span>
            <span className="text-2xl font-bold text-white tracking-tighter leading-none whitespace-nowrap">{current.total ? current.total.toLocaleString() : '---'}</span>
            <div className="mt-1.5 h-4 flex items-center">
              {current.benefit > 0 && (
                <span className="text-[10px] text-emerald-400 font-bold px-2 py-0.5 border border-emerald-500/20 rounded bg-emerald-500/5 uppercase leading-none">Benefit: +{current.benefit.toLocaleString()}</span>
              )}
            </div>
          </div>

          <div className="flex-1 min-w-[200px] pl-2">
            {current.k_votes && current.g_votes ? (
              <div className="w-full">
                <div className="flex justify-between items-end mb-1.5 text-[10px] font-bold uppercase tracking-tight">
                  <div className="flex items-center gap-2"><span className="text-blue-400 font-extrabold">KOR #{current.k_rank}</span><span className="text-zinc-100 font-medium">{current.k_votes.toLocaleString()}</span></div>
                  <div className="flex items-center gap-2"><span className="text-zinc-100 font-medium">{current.g_votes.toLocaleString()}</span><span className="text-pink-400 font-extrabold">GLB #{current.g_rank}</span></div>
                </div>
                <div className="relative h-2 w-full bg-[#222222] rounded-full overflow-hidden flex ring-1 ring-white/10">
                  <div className="h-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.3)]" style={{ width: `${(current.k_votes / (current.k_votes + current.g_votes)) * 100}%` }} />
                  <div className="h-full bg-pink-600 shadow-[0_0_8px_rgba(219,39,119,0.3)]" style={{ width: `${(current.g_votes / (current.k_votes + current.g_votes)) * 100}%` }} />
                </div>
                <div className="flex justify-between mt-1 text-[10px] font-bold text-zinc-400 px-0.5">
                  <span>{Math.round((current.k_votes / (current.k_votes + current.g_votes)) * 100)}%</span>
                  <span>{Math.round((current.g_votes / (current.k_votes + current.g_votes)) * 100)}%</span>
                </div>
              </div>
            ) : <div className="flex items-center h-8 text-[10px] font-bold text-zinc-500 uppercase tracking-widest italic">{current.total > 0 ? "Detail Stats Not Disclosed" : "No Detailed Data"}</div>}
          </div>
        </div>
      </div>
    </div>
  );
});

export default VotingAnalysis;