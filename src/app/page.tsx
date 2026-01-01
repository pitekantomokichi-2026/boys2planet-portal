"use client";

import React from 'react';
import Hero from '@/components/Hero';
import YoutubeCountdown from '@/components/YoutubeCountdown'; 
import { 
  BlogPreview, 
  GroupsPreview, 
  FinalRankingHome, 
  NewsSectionHome, 
  VideoSectionHome 
} from '@/components/HomeSections';
import AdminIntro from '@/components/AdminIntro';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
    >
      {/* ヒーロー（以前からあったもの） */}
      <Hero onCta={(link) => {
        window.location.href = link;
      }} />

      {/* YouTubeカウントダウン（新機能！） */}
      <YoutubeCountdown />

      <div className="relative z-20">
        <FinalRankingHome />

        <NewsSectionHome onNewsClick={(id) => {
          window.location.href = `/news/${id}`;
        }} />
    
        <BlogPreview onBlogClick={(id) => {
          window.location.href = `/blog/${id}`;
        }} />

        <VideoSectionHome />

        <GroupsPreview onGroupCta={() => {
          window.location.href = '/groups';
        }} />

        <AdminIntro />
      </div>
    </motion.div>
  );
}