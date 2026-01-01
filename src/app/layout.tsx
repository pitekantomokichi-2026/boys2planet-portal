"use client"; // フック（useStateなど）を使うために必要です
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat', // これでCSS変数として使えるようになります
});
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation'; // URLを取得するためのフック
import Link from 'next/link'; // ページ遷移用のコンポーネント
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Instagram, Youtube, X as XIcon } from 'lucide-react';
import GeminiAssistant from '@/components/GeminiAssistant';
import "@/app/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname(); // 現在のURL（例: "/news"）
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // URLが変わったらメニューを閉じる
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const navigation = [
    { id: 'home', label: 'TOP', href: '/' },
    { id: 'news', label: 'NEWS', href: '/news' },
    { id: 'blog', label: 'BLOG', href: '/blog' },
    { id: 'trainees', label: 'TRAINEES', href: '/trainees' },
    { id: 'culture', label: 'CULTURE', href: '/culture' },
    { id: 'groups', label: 'GROUPS', href: '/groups' },
    { id: 'ranking', label: 'RANKING', href: '/ranking' },
  ];

  return (
    <html lang="ja">
      <body className={`${montserrat.variable} min-h-screen bg-[#222222] text-white overflow-x-hidden selection:bg-purple-600 selection:text-white font-sans`}>
        
        {/* Navigation */}
        <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-10 py-6 flex justify-between items-center transition-all bg-[#222222]/50 backdrop-blur-3xl border-b border-white/5">
          <Link href="/" className="flex items-center gap-3 cursor-pointer group">
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-bold text-purple-500 mb-[-2px] tracking-widest uppercase italic-none">Archive Portal</span>
              <h1 className="text-3xl md:text-4xl font-montserrat font-black tracking-tighter leading-none text-white italic-none">
  BOYS<span className="text-purple-500">2</span>PLANET
</h1>
            </div>
          </Link>

          <div className="hidden lg:flex gap-10 items-center">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`font-montserrat text-[11px] font-black tracking-[0.4em] transition-all hover:text-purple-400 relative py-2 uppercase italic-none ${
                  (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)) ? 'text-purple-500' : 'text-zinc-300'
                }`}
              >
                {item.label}
                {(item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)) && (
                  <motion.div layoutId="navline" className="absolute bottom-0 left-0 w-full h-[3px] bg-purple-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          <button className="w-12 h-12 flex items-center justify-center text-white lg:hidden border border-white/10 rounded-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} className="fixed inset-0 z-[110] bg-[#222222] flex flex-col items-center justify-center gap-10">
              {navigation.map((item) => (
                <Link key={item.id} href={item.href} className={`text-5xl font-montserrat font-black tracking-tighter uppercase italic-none ${pathname === item.href ? 'text-purple-500' : 'text-white'}`}>
                  {item.label}
                </Link>
              ))}
              <button onClick={() => setIsMenuOpen(false)} className="mt-16 w-20 h-20 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all shadow-2xl"><X size={32} /></button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="relative z-10">
          {children}
        </main>

        {/* Gemini & Footer (以前のApp.tsxから移植) */}
        <button onClick={() => setIsAssistantOpen(true)} className="fixed bottom-10 right-6 md:right-10 w-20 h-20 bg-purple-600 text-white rounded-full shadow-[0_20px_50px_rgba(124,58,237,0.4)] flex items-center justify-center hover:scale-110 transition-all z-50 group border border-purple-500">
          <MessageCircle size={32} className="group-hover:rotate-12 transition-transform" />
        </button>
        <GeminiAssistant isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />

        <footer className="bg-[#222222] text-white pt-40 pb-20 border-t border-white/5 relative overflow-hidden italic-none">
  <div className="max-w-[1400px] mx-auto px-10 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-32">
      <div className="lg:col-span-5">
        <h2 className="text-4xl font-montserrat font-black uppercase tracking-tighter mb-10 leading-none">BOYS<span className="text-purple-500">2</span>PLANET</h2>
        <p className="text-zinc-300 text-sm leading-relaxed tracking-[0.07em] max-w-sm my-12 font-light italic-none">
        「BOYS II PLANET」（ボーイズ・ツー・プラネット）は、前作「BOYS PLANET」の続編で、Mnetが制作するサバイバルオーディション番組です。<br />
        <br />
         日本ではABEMAで国内独占配信。無料で視聴可能です。YouTubeでも視聴できます。<br /><br />
         <a 
            href="https://share.mnetplus.world/boys2planet?hl=ja" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-zinc-400 hover:text-purple-400 transition-colors flex items-center gap-6 group"
          >
  BOYS II PLANET Mnet公式日本語サイト
</a><br />
2025年7月17日から日韓同時放送が開始され、9月25日に最終回を迎えました。<br />
        <br />
        </p>
      </div>

      <div className="lg:col-span-3">
        <h3 className="text-[11px] font-black tracking-[0.6em] text-white uppercase mb-12 border-l-4 border-purple-600 pl-6">NAVIGATION</h3>
        <div className="flex flex-col gap-6">
          {navigation.map(nav => (
            <Link 
              key={nav.id} 
              href={nav.href} 
              className="text-xs font-bold text-zinc-500 hover:text-purple-400 transition-all text-left uppercase tracking-[0.3em]"
            >
              {nav.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="lg:col-span-4">
        <h3 className="text-[11px] font-black tracking-[0.6em] text-white uppercase mb-12 border-l-4 border-purple-600 pl-6">FOLLOW ME</h3>
        <div className="flex flex-col gap-8">
          {/* X (Twitter) のリンク修正 */}
          <a href="https://x.com/onma56" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500 group-hover:text-white group-hover:bg-purple-600 transition-all shadow-xl">
              {/* アイコンのインポート名が XIcon になっている場合は XIcon に書き換えてください */}
              <XIcon size={20} />
            </div>
            <span className="text-xs font-black tracking-widest text-zinc-500 group-hover:text-white uppercase">X (Twitter)</span>
          </a>

          {/* Instagram のリンク修正 */}
          <a href="https://www.instagram.com/onma.56/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500 group-hover:text-white group-hover:bg-purple-600 transition-all shadow-xl">
              <Instagram size={20} />
            </div>
            <span className="text-xs font-black tracking-widest text-zinc-500 group-hover:text-white uppercase">Instagram Daily</span>
          </a>

        </div>
      </div>
    </div>

    <div className="flex flex-col md:flex-row justify-between items-center pt-20 border-t border-white/5 gap-10">
      <p className="text-zinc-700 text-[10px] font-black tracking-[1.2em] uppercase">© 2026 BOYS2PLANET OFFICIAL ARCHIVE</p>
      <div className="flex gap-12 text-[10px] font-black text-zinc-800 tracking-[0.5em] uppercase">
        {/* <a href="#" className="hover:text-white transition-all">Cookies</a>
        <a href="#" className="hover:text-white transition-all">Privacy</a>
        <a href="#" className="hover:text-white transition-all">Terms</a> */}
      </div>
    </div>
  </div>

        </footer>
      </body>
    </html>
  );
}