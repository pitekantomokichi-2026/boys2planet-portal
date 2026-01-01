
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Users, Star, Music, X, Info, TrendingUp, ArrowRight } from 'lucide-react';

const missions = [
  {
    id: '1',
    title: 'ランク分けテストああああ',
    subtitle: 'STAR LEVEL TEST',
    description: '154名の練習生が初めてマスターの前で実力を披露。オールスターからノースターまで振り分け。',
    icon: <Star className="text-yellow-500" />,
    color: 'border-yellow-500',
    result: 'ノースター脱落',
    longDesc: '最初の格付けテスト。事務所別のパフォーマンスでマスターたちが実力を評価。胸につけるスターの数が決定した運命のスタート。'
  },
  {
    id: '2',
    title: '1vs1バトル',
    subtitle: 'FIRST MISSION',
    description: 'プラネット合流後初のバトル。5曲の課題曲で10グループが対決。',
    icon: <Music className="text-blue-500" />,
    color: 'border-blue-500',
    result: '上位48名が生存',
    longDesc: 'KとCが同じ課題曲で競い合うバトル。チームワークと個人のアピールが試される重要なステージ。'
  },
  {
    id: '3',
    title: 'ポジションバトル',
    subtitle: 'SECOND MISSION',
    description: 'ボーカル、ダンス、ラップの各ポジションに分かれて競う、実力重視のバトル。',
    icon: <Users className="text-purple-500" />,
    color: 'border-purple-500',
    result: '上位24名が生存',
    longDesc: '自らの得意分野で勝負するステージ。編曲や振付にも練習生が関わり、アーティストとしての才能が開花。'
  },
  {
    id: '4',
    title: 'コンセプトバトル',
    subtitle: 'THIRD MISSION',
    description: 'オリジナル新曲でのパフォーマンス。最高難度のダンスと歌唱が求められる。',
    icon: <Star className="text-pink-500" />,
    color: 'border-pink-500',
    result: '上位16名が生存',
    longDesc: '番組のために書き下ろされた新曲での対決。プロとしての実力と、ファンの熱量が最高潮に。'
  },
  {
    id: '5',
    title: 'ファイナル',
    subtitle: 'THE FINAL',
    description: '夢のデビューをかけた最後の戦い。生放送の投票でデビューメンバーが決定。',
    icon: <Trophy className="text-white" />,
    color: 'border-white',
    result: '上位8名がデビュー',
    longDesc: '数か月に及ぶ旅の終着点。世界中のスタークリエイターの選択により、伝説のデビューメンバーが誕生した瞬間。'
  }
];

const MissionTimeline: React.FC = () => {
  const [selected, setSelected] = useState<typeof missions[0] | null>(null);

  return (
    <div className="bg-[#222222] py-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-left mb-16">
        <h2 className="text-5xl md:text-7xl font-montserrat font-black tracking-tighter text-white uppercase leading-none">MISSION LOG</h2>
        <div className="flex items-center gap-6 mt-6">
          <div className="w-16 h-[2px] bg-purple-600"></div>
          <span className="text-xs font-black text-zinc-400 tracking-[0.5em] uppercase">夢の軌跡</span>
        </div>
      </div>

      <div className="relative pl-6 md:pl-0 max-w-4xl mx-auto pb-20">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 md:-translate-x-1/2"></div>
        {missions.map((m, i) => (
          <motion.div 
            key={m.id}
            onClick={() => setSelected(m)}
            className={`relative mb-16 flex flex-col md:flex-row items-center gap-8 cursor-pointer group ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className="absolute left-[-22px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-[#222222] border-2 border-purple-500 flex items-center justify-center z-10 shadow-lg group-hover:scale-110 transition-transform">
              {React.cloneElement(m.icon as React.ReactElement<any>, { size: 16 })}
            </div>
            <div className={`w-full md:w-[45%] p-8 rounded-2xl bg-[#2a2a2a] border border-white/5 transition-all group-hover:border-purple-600/30 shadow-xl`}>
               <span className="text-[9px] font-black tracking-widest text-purple-500 uppercase mb-2 block">{m.subtitle}</span>
               <h3 className="text-2xl font-black text-white uppercase mb-4">{m.title}</h3>
               <p className="text-zinc-400 text-sm leading-relaxed mb-6">{m.description}</p>
               <span className="text-[10px] font-black text-zinc-500 uppercase border border-white/10 px-3 py-1">{m.result}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[700] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="absolute inset-0 bg-[#222222]/95 backdrop-blur-xl" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#2a2a2a] rounded-3xl overflow-hidden shadow-2xl border border-white/10 p-10 md:p-16 flex flex-col items-center text-center"
            >
              <button onClick={() => setSelected(null)} className="absolute top-8 right-8 text-zinc-500 hover:text-white"><X size={32} /></button>
              <span className="text-xs font-black tracking-[0.5em] text-purple-500 uppercase mb-6">{selected.subtitle}</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase text-white mb-10 leading-none">{selected.title}</h2>
              <p className="text-lg text-zinc-200 leading-loose mb-12 font-serif-jp tracking-widest italic-none">
                {selected.longDesc}
              </p>
              <div className="flex gap-8 border-t border-white/10 pt-10 w-full justify-center">
                 <div>
                    <p className="text-[10px] text-zinc-500 font-black uppercase mb-1">Impact Result</p>
                    <p className="text-xl font-black text-white">{selected.result}</p>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MissionTimeline;
