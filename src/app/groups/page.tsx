"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Users, ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation'; // ここを修正
import { GROUP_LIST } from '../../data/groupConfig';
import { PageHeader } from '../../components/HomeSections';

const GroupsPage = () => {
  const router = useRouter();

  const handleGroupClick = (categoryId: number, groupName: string) => {
    // 詳細ページへ遷移（IDをURLに使い、名前をクエリで渡す）
    router.push(`/groups/${categoryId}?name=${encodeURIComponent(groupName)}`);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <main className="pt-[100px] md:pt-[120px]">
        <div className="max-w-[1400px] mx-auto px-6 pb-40">
          <PageHeader title="GROUPS" subTitle="グループ情報" centered />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {GROUP_LIST.map((group, index) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleGroupClick(group.categoryId, group.name)} 
                className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-white/5"
              >
                <img 
                  src={group.image} 
                  alt={group.name}
                  className="w-full h-full object-cover opacity-50 grayscale group-hover:opacity-80 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-[1px] bg-purple-600 group-hover:w-20 transition-all duration-500" />
                    <span className="text-purple-500 text-[10px] font-black tracking-widest uppercase flex items-center gap-2">
                      <Users size={12} /> Artist ID: {group.id}
                    </span>
                  </div>
                  <div className="flex justify-between items-end">
                    <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none group-hover:text-purple-400 transition-colors">
                      {group.name}
                    </h3>
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default GroupsPage;