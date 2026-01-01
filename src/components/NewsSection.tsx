export const NewsSectionHome: React.FC<{ onNewsClick: (id: string) => void }> = ({ onNewsClick }) => {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // NEWSカテゴリーのIDに書き換えてください
  const NEWS_CATEGORY_ID = 36; 

  useEffect(() => {
    const fetchNews = async () => {
      try {
        // カテゴリー指定 & 画像取得用の _embed
        const response = await fetch(
          `https://tomokichi.net/boysplanet2/wp-json/wp/v2/posts?categories=${NEWS_CATEGORY_ID}&per_page=4&_embed`
        );
        const data = await response.json();
        setNews(data);
      } catch (error) {
        console.error("News fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return <div className="py-20 text-center text-zinc-500 uppercase tracking-widest text-xs">Loading Archive...</div>;

  const [main, ...subs] = news;

  return (
    <section className="bg-[#222222] py-10 overflow-hidden">
      <SectionHeader title="NEWS" subTitle="最新の動向" />
      
      {main && (
        <FullWidthBanner 
          src={main._embedded?.['wp:featuredmedia']?.[0]?.source_url || "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2600"} 
          title={main.title.rendered} 
          category="Breaking"
          onClick={() => onNewsClick(main.id.toString())} 
        />
      )}

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        {subs.map((item, idx) => {
          const itemRef = useRef(null);
          const { scrollYProgress } = useScroll({ target: itemRef, offset: ["start end", "end start"] });
          const imgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
          
          return (
            <motion.div key={item.id} ref={itemRef} whileHover={{ y: -8 }} className="cursor-pointer group" onClick={() => onNewsClick(item.id.toString())}>
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#2a2a2a] border border-white/5 mb-6 relative">
                <motion.img 
                  style={{ y: imgY }} 
                  src={item._embedded?.['wp:featuredmedia']?.[0]?.source_url || "/images/news-placeholder.webp"} 
                  className="absolute inset-0 w-full h-[130%] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  alt="" 
                />
              </div>
              <span className="text-[9px] text-purple-500 block mb-2 font-black tracking-widest uppercase italic-none">
                {new Date(item.date).toLocaleDateString()}
              </span>
              <h4 
                className="text-lg font-black leading-tight text-white group-hover:text-purple-400 transition-colors tracking-tight uppercase italic-none line-clamp-2"
                dangerouslySetInnerHTML={{ __html: item.title.rendered }}
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};