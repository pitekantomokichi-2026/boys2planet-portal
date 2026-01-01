
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Loader2 } from 'lucide-react';
import { chatWithAssistant } from '@/services/gemini';

interface GeminiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const GeminiAssistant: React.FC<GeminiAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const res = await chatWithAssistant(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', text: res || 'すみません、お答えできません。' }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', text: 'エラーが発生しました。時間を置いてからお試しください。' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed bottom-8 right-8 w-full max-w-md h-[600px] bg-[#160d2b] border border-purple-500/30 rounded-3xl shadow-[0_0_50px_rgba(147,51,234,0.3)] z-[101] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border-b border-purple-500/20 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-900/50">
                  <Sparkles size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white tracking-widest text-sm">B2P NAVIGATOR</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] text-purple-300 uppercase font-bold tracking-tighter">Powered by Gemini 3</span>
                  </div>
                </div>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth"
            >
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center px-4 space-y-6">
                  <div className="w-16 h-16 bg-purple-900/30 rounded-2xl flex items-center justify-center border border-purple-500/20">
                     <Sparkles size={32} className="text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">こんにちは、スターライト！</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      ボイプラ2について何でも聞いてください。<br />
                      練習生のこと、仕組みのこと、私が全力でサポートします。
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 w-full">
                    <button onClick={() => setInput('ソン・ハンビンの魅力は？')} className="text-xs p-3 rounded-xl bg-purple-900/20 border border-purple-500/10 text-purple-300 hover:bg-purple-900/40 transition-all text-left">「ソン・ハンビンの魅力は？」</button>
                    <button onClick={() => setInput('ファイナル投票の仕組みを教えて')} className="text-xs p-3 rounded-xl bg-purple-900/20 border border-purple-500/10 text-purple-300 hover:bg-purple-900/40 transition-all text-left">「ファイナル投票の仕組みを教えて」</button>
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-purple-600 text-white rounded-tr-none' 
                      : 'bg-purple-900/20 border border-purple-500/20 text-gray-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-purple-900/20 border border-purple-500/20 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                    <Loader2 className="animate-spin text-purple-500" size={16} />
                    <span className="text-xs text-purple-400 animate-pulse uppercase tracking-[0.2em]">Thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-purple-500/20 bg-black/20">
              <div className="relative">
                <input
                  type="text"
                  placeholder="質問を入力..."
                  className="w-full bg-purple-950/40 border border-purple-500/30 rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white hover:bg-purple-500 disabled:opacity-50 transition-all"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GeminiAssistant;
