
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Info, Loader2 } from 'lucide-react';
import { getKPopTermExplanation } from '../services/gemini';

const initialTerms = [
  { term: 'ベネフィット', category: 'System', meaning: 'ミッションで勝利したチームや練習生に与えられる加点のこと。' },
  { term: 'ケミ', category: 'Fan', meaning: 'ケミストリー（相性）の略。仲の良いコンビや組み合わせのこと。' },
  { term: 'マスタニム', category: 'Fan', meaning: 'アイドルの写真を撮影し、布教活動をするファンの代表。' },
  { term: 'エンディング妖精', category: 'Performance', meaning: '曲が終わった瞬間にカメラに抜かれ、印象的な表情をする人のこと。' },
  { term: '直カメラ (チッケム)', category: 'Performance', meaning: '特定の練習生だけをずっと追いかけて撮影した映像。' }
];

const KPopWiki: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAiDeepDive = async (term: string) => {
    setSelectedTerm(term);
    setLoading(true);
    setAiExplanation(null);
    try {
      const result = await getKPopTermExplanation(term);
      setAiExplanation(result || '解説を取得できませんでした。');
    } catch (e) {
      setAiExplanation('エラーが発生しました。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-montserrat font-extrabold tracking-tighter mb-4">
          K-POP <span className="text-purple-500 underline decoration-purple-500/30 underline-offset-8">WIKI</span>
        </h2>
        <p className="text-gray-400 font-light">初心者でも安心！ボイプラ2を楽しむための用語集</p>
      </div>

      <div className="relative max-w-xl mx-auto mb-12">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400/50" size={20} />
        <input
          type="text"
          placeholder="用語を検索 (例: 練習生, チッケム...)"
          className="w-full bg-purple-900/10 border border-purple-500/30 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:border-purple-500 transition-all shadow-xl shadow-purple-900/10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAiDeepDive(search)}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
           <button 
             onClick={() => handleAiDeepDive(search)}
             disabled={!search || loading}
             className="px-4 py-1.5 bg-purple-600 rounded-lg text-xs font-bold hover:bg-purple-500 disabled:opacity-50 transition-all flex items-center gap-2"
           >
             {loading ? <Loader2 size={14} className="animate-spin" /> : 'AI解説'}
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {initialTerms.map((item) => (
          <motion.div
            key={item.term}
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl bg-purple-950/20 border border-purple-900/30 backdrop-blur-md group"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="px-2 py-0.5 rounded bg-black/40 text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.category}</span>
              <button 
                onClick={() => handleAiDeepDive(item.term)}
                className="text-purple-400 hover:text-purple-300 transition-colors"
              >
                <Info size={18} />
              </button>
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{item.term}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{item.meaning}</p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedTerm && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 left-6 right-6 md:left-auto md:right-10 md:w-96 z-50 bg-[#1e133a] rounded-2xl shadow-2xl border border-purple-500/50 p-6 overflow-hidden"
          >
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-bold flex items-center gap-2">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                   <span className="text-[10px] text-white">AI</span>
                </div>
                {selectedTerm} の解説
              </h4>
              <button onClick={() => setSelectedTerm(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center py-10 gap-4">
                <Loader2 className="animate-spin text-purple-500" size={32} />
                <p className="text-xs text-purple-300 animate-pulse tracking-widest uppercase">Analyzing with Gemini...</p>
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-gray-200">
                {aiExplanation}
              </p>
            )}
            
            <div className="mt-4 pt-4 border-t border-purple-500/20 flex justify-between items-center">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Powered by Gemini 3</span>
              <button 
                onClick={() => setSelectedTerm(null)}
                className="text-xs text-purple-400 font-bold hover:underline"
              >閉じる</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default KPopWiki;
