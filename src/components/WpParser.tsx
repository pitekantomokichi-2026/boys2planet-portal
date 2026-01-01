// src/utils/wp-parser.tsx
import parse, { HTMLReactParserOptions, Element } from 'html-react-parser';

/**
 * YouTubeプレイヤーのコンポーネント
 */
const YouTubePlayer = ({ url }: { url: string }) => {
  const videoId = url.includes('v=') 
    ? url.split('v=')[1]?.split('&')[0] 
    : url.split('/').pop();

  return (
    <div className="my-6 aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

/**
 * サイト全体で使えるWPコンテンツ変換関数
 */
export const parseWpContent = (html: string) => {
  const options: HTMLReactParserOptions = {
    replace: (domNode) => {
      if (domNode instanceof Element && domNode.name === 'a') {
        const href = domNode.attribs.href || '';
        if (href.includes('youtube.com/watch') || href.includes('youtu.be/')) {
          return <YouTubePlayer url={href} />;
        }
      }
    },
  };
  return parse(html, options);
};