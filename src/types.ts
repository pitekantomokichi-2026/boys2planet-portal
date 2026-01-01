

export enum Planet {
  K = 'Planet K',
  C = 'Planet C'
}

export enum StarRank {
  AllStar = 'All Star',
  ThreeStar = '3 Star',
  TwoStar = '2 Star',
  OneStar = '1 Star',
  NoStar = 'No Star'
}

export interface FeaturedPost {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  category: 'EPISODE' | 'TRAINEE' | 'DEBUT' | 'OTHER';
  date: string;
  link: string;
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  content: string;
  image: string; // 追加
  isUrgent?: boolean;
}

export interface BlogEntry {
  id: string;
  episode?: number;
  category: 'エピソード' | '練習生フォーカス' | 'ライブレポート' | '雑記';
  title: string;
  content: string;
  highlights: string[];
  date: string;
  image: string;
}

export interface ReviewEntry {
  episode: number;
  date: string;
  title: string;
  content: string;
  highlights: string[];
}

export interface Group {
  id: string;
  name: string;
  image: string;
  desc: string;
  status: string;
  members: string[];
}

export interface VotingStat {
  round: string;
  rank: number;
  rankChange?: 'up' | 'down' | 'stay';
  votes: string;
  benefit?: string;
  kRank?: string;
  kPoints?: string;
  gRank?: string;
  gPoints?: string;
  kPercent?: string;
  gPercent?: string;
}

export interface RankingItem {
  traineeId: string;
  rank: number;
  totalViews: string;
  hourlyGrowth: string;
  likes: string;
  comments: string;
  videoUrl: string;
}

export interface RankingCategory {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  items: RankingItem[];
}

export interface Trainee {
  id: string;
  nameJa: string;
  nameKo: string;
  nameEn: string;
  birthDate: string;
  country: string;
  countryFlag?: string;
  height: number;
  agency: string;
  career?: string;
  mbti: string;
  images: string[];
  planet: Planet;
  starRank: StarRank;
  currentRank: number;
  rankHistory: number[];
  isEliminated: boolean;
  activityContent?: string;
  missions?: { 
    name: string; 
    song?: string; 
    result?: string; 
    stars: number; 
    description?: string; 
    benefit?: string;
  }[];
  votingStats?: VotingStat[];
  reviews?: { title: string; content: string; }[];
  videos?: { title: string; thumbnail: string; url: string; }[];
  existingGroup?: {
    imageUrl: string;
    name: string;
    description: string;
    currentStatus: string;
    link?: string;
  };
}
