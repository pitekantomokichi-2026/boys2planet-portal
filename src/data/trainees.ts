
import { Trainee, Planet, StarRank, NewsItem, BlogEntry, ReviewEntry, Group } from '../types';

export const mockTrainees: Trainee[] = [
  {
    id: 'shb-1',
    nameJa: 'ソン・ハンビン',
    nameKo: '성한ビン',
    nameEn: 'SUNG HAN BIN',
    birthDate: '2001.06.13',
    country: 'KOREA',
    height: 179,
    agency: 'STUDIO GL1DE',
    mbti: 'ENFJ',
    images: ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200'],
    planet: Planet.K,
    starRank: StarRank.AllStar,
    currentRank: 1,
    rankHistory: [1, 1],
    isEliminated: false,
    activityContent: '圧倒的な実力とリーダーシップで、番組開始から常にトップを走り続けた伝説のセンター。',
  },
  {
    id: 'zh-1',
    nameJa: 'ジャン・ハオ',
    nameKo: '장ハオ',
    nameEn: 'ZHANG HAO',
    birthDate: '2000.07.25',
    country: 'CHINA',
    height: 180,
    agency: 'YUEHUA ENTERTAINMENT',
    mbti: 'ISFP',
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1200'],
    planet: Planet.C,
    starRank: StarRank.AllStar,
    currentRank: 2,
    rankHistory: [7, 2],
    isEliminated: false,
  },
  {
    id: 'sm-1',
    nameJa: 'ソク・マシュー',
    nameKo: '석매튜',
    nameEn: 'SEOK MATTHEW',
    birthDate: '2002.05.28',
    country: 'CANADA',
    height: 170,
    agency: 'MNH ENTERTAINMENT',
    mbti: 'ENFJ',
    images: ['https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=1200'],
    planet: Planet.C,
    starRank: StarRank.TwoStar,
    currentRank: 3,
    rankHistory: [32, 3],
    isEliminated: false,
  },
  {
    id: 'hyj-1',
    nameJa: 'ハン・ユジン',
    nameKo: '한유진',
    nameEn: 'HAN YU JIN',
    birthDate: '2007.03.20',
    country: 'KOREA',
    height: 177,
    agency: 'YUEHUA ENTERTAINMENT',
    mbti: 'ENFP',
    images: ['https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=1200'],
    planet: Planet.K,
    starRank: StarRank.AllStar,
    currentRank: 9,
    rankHistory: [3, 9],
    isEliminated: false,
  },
  {
    id: 'test-1',
    nameJa: 'パク・ゴヌク',
    nameKo: '박건욱',
    nameEn: 'PARK GUN WOOK',
    birthDate: '2005.01.10',
    country: 'KOREA',
    height: 183,
    agency: 'JELLYFISH',
    mbti: 'ENFJ',
    images: ['https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1200'],
    planet: Planet.K,
    starRank: StarRank.AllStar,
    currentRank: 5,
    rankHistory: [15, 5],
    isEliminated: false,
  }
];

export const mockNews: NewsItem[] = [
  {
    id: 'news-1',
    date: '2024.10.15',
    category: 'DEBUT',
    title: 'ALD1 デビューアルバムがミリオンセラー達成！',
    content: 'ボイプラ2から誕生したALD1のデビューアルバムが、発売1週間で100万枚を突破し、歴史を塗り替えました。',
    image: 'https://images.unsplash.com/photo-1514525253361-b83f85dfd75c?auto=format&fit=crop&q=80&w=2600',
    isUrgent: true
  },
  {
    id: 'news-2',
    date: '2024.10.18',
    category: 'EVENT',
    title: '世界最大級のK-POPアワード出演決定',
    content: 'ALD1が年末の大型授賞式への出演を電撃発表。初の新人賞獲得なるか注目が集まっています。',
    image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=1600',
    isUrgent: false
  },
  {
    id: 'news-3',
    date: '2024.10.20',
    category: 'RELEASE',
    title: '日本デビューシングル詳細発表',
    content: '待望の日本デビュー曲が発表。日本語バージョンの先行配信もスタートし、チャートを席巻中。',
    image: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&q=80&w=1600',
    isUrgent: false
  },
  {
    id: 'news-4',
    date: '2024.10.22',
    category: 'MEDIA',
    title: '初の単独リアリティ番組が放送開始',
    content: 'メンバーの素顔に迫るリアリティ番組。デビュー準備の裏側を独占公開。',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1600',
    isUrgent: false
  }
];

export const mockBlogEntries: BlogEntry[] = [
  {
    id: 'blog-1',
    episode: 9,
    category: 'エピソード',
    title: 'ファイナルの奇跡：ALD1誕生の瞬間',
    content: 'ついに迎えた運命の日。154人の夢が凝縮されたあのステージを振り返ります。',
    highlights: ['ソン・ハンビンの涙', 'サプライズ発表', '伝説の Here I Am'],
    date: '2024.10.20',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=2600'
  },
  {
    id: 'blog-2',
    category: '練習生フォーカス',
    title: '絶対的センター、ソン・ハンビンの軌跡',
    content: '初回から最終回まで、彼がなぜ1位であり続けたのか。その魅力を徹底分析。',
    highlights: ['完璧なビジュアル', '誠実なリーダーシップ'],
    date: '2024.10.21',
    image: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&q=80&w=1600'
  },
  {
    id: 'blog-3',
    category: 'エピソード',
    title: 'コンセプトバトルの熱狂をもう一度',
    content: 'オリジナル曲で挑んだサードミッション。全4曲のパフォーマンスレビュー。',
    highlights: ['Over Me の衝撃', 'Say My Name の可愛さ'],
    date: '2024.09.30',
    image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=1600'
  },
  {
    id: 'blog-4',
    category: '雑記',
    title: 'スタークリエイターとしての半年間',
    content: '管理人がボイプラ2を通じて感じた、K-POPサバイバルの魔力。',
    highlights: ['寝不足の毎日', '投票の重み'],
    date: '2024.10.25',
    image: 'https://images.unsplash.com/photo-1514525253361-b83f85dfd75c?auto=format&fit=crop&q=80&w=1600'
  },
  {
    id: 'blog-5',
    category: 'ライブレポート',
    title: 'ALD1 デビューショーケース参戦記',
    content: '幸運にも当選したデビューショーケース。会場の熱気とメンバーの表情。',
    highlights: ['生歌の迫力', 'ペンライトの海'],
    date: '2024.11.05',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1600'
  }
];

export const mockGroups: Group[] = [
  {
    id: 'ald1',
    name: 'ALD1',
    image: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&q=80&w=2600',
    desc: 'ボイプラ2から誕生した伝説の8人組。',
    status: 'デビュー活動中',
    members: ['ソン・ハンビン', 'ジャン・ハオ', 'ソク・マシュー', 'リッキー', 'パク・ゴヌク', 'キム・テレ', 'キム・ギュビン', 'ハン・ユジン']
  },
  {
    id: 'evnne',
    name: 'EVNNE',
    image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=1600',
    desc: '人気練習生たちで結成された派生グループ。',
    status: '活動中',
    members: ['ケイタ', 'パク・ハンビン', 'イ・ジョンヒョン', 'ユ・スンオン', 'ジ・ユンソ', 'ムン・ジョンヒョン', 'パク・ジフ']
  },
  {
    id: 'onepact',
    name: 'ONE PACT',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1600',
    desc: '多様な魅力を持つ5人組。',
    status: '活動中',
    members: ['ジョンウ', 'ソンミン', 'イェダム', 'テグ', 'ジェイ']
  },
  {
    id: 'tiot',
    name: 'TIOT',
    image: 'https://images.unsplash.com/photo-1514525253361-b83f85dfd75c?auto=format&fit=crop&q=80&w=1600',
    desc: 'プレデビューから注目を集める4人組。',
    status: '活動中',
    members: ['キム・ミンソン', 'クム・ジュンヒョン', 'ホン・ゴニ', 'チェ・ウジン']
  },
  {
    id: 'ampersandone',
    name: 'AMPERS&ONE',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1600',
    desc: '多国籍メンバーで構成された新人。',
    status: '活動中',
    members: ['ナ・カムデン', 'ブライアン', 'チェ・ジホ']
  }
];

export const mockReviews: ReviewEntry[] = [
  {
    episode: 1,
    date: '2024.02.02',
    title: '伝説の幕開け',
    content: '154名の練習生が初めて一堂に会した第1話。',
    highlights: ['オールスターの衝撃', 'マスターたちの厳しい評価']
  }
];
