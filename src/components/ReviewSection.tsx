
import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Heart, AlertCircle, MessageSquareQuote, Calendar } from 'lucide-react';
import { mockReviews } from '../data/trainees';

const ReviewSection: React.FC = () => {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-montserrat font-extrabold tracking-tighter mb-4 uppercase">
          Episode <span className="text-purple-500">Reviews</span>
        </h2>
        <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full mb-6"></div>
        <p className="text-gray-400 font-light max-w-2xl mx-auto">
          管理人の個人的な感想とともに、ボイプラ２の各エピソードを振り返ります。
          あなたの感じた感動や驚きを思い出してみてください。
        </p>
      </div>

      <div className="space-y-12">
        {mockReviews.map((review, i) => (
          <motion.div
            key={review.episode}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative group bg-[#160d2b] border border-purple-900/40 rounded-[2rem] p-8 md:p-12 shadow-2xl"
          >
            <div className="absolute top-0 right-12 -translate-y-1/2 w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-purple-900/40">
              <span className="font-montserrat font-black text-2xl">EP{review.episode}</span>
            </div>

            <div className="mb-8">
              <div className="flex items-center gap-2 text-purple-400 font-montserrat text-xs tracking-widest uppercase mb-2">
                <Calendar size={14} /> {review.date}
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">{review.title}</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <div className="relative">
                  <Quote size={48} className="absolute -top-6 -left-6 text-purple-900/30 -z-0" />
                  <p className="relative z-10 text-gray-300 leading-loose italic mb-8">
                    {review.content}
                  </p>
                </div>
                
                <div className="bg-purple-950/20 rounded-2xl p-6 border border-purple-500/10">
                   <h4 className="flex items-center gap-2 text-sm font-bold text-purple-300 mb-4">
                     <Heart size={16} fill="currentColor" /> 今回の推しポイント
                   </h4>
                   <ul className="space-y-3">
                     {review.highlights.map((h, idx) => (
                       <li key={idx} className="flex items-start gap-3 text-sm text-gray-400">
                         <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                         {h}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center">
                 <div className="aspect-video bg-purple-900/20 rounded-3xl border border-purple-500/20 flex flex-col items-center justify-center text-center p-8">
                   <MessageSquareQuote size={40} className="text-purple-500 mb-4 opacity-50" />
                   <p className="text-xs text-gray-500 font-medium mb-4">このエピソードの話題は...</p>
                   <p className="text-sm font-bold text-purple-200">「チッケム再生数が爆上がり！」</p>
                   <button className="mt-6 px-6 py-2 bg-purple-600/20 border border-purple-500/50 rounded-full text-xs font-bold hover:bg-purple-500 transition-all">
                     YouTubeで映像を見る
                   </button>
                 </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ReviewSection;