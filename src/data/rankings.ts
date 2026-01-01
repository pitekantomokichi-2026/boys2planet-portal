
import { RankingCategory } from '../types';

export const mockRankings: RankingCategory[] = [
  {
    id: 'concept',
    title: 'Concept Battle',
    subtitle: 'YouTube Data Analysis',
    date: '2024.09.15',
    description: 'サードミッション「コンセプトバトル」。再生回数だけでなく、ファンの熱量を表す「時速増加数」や「いいね」に注目。',
    items: [
      { traineeId: 'shb-1', rank: 1, totalViews: '2,450,300', hourlyGrowth: '15,200', likes: '120,400', comments: '12,500', videoUrl: '#' },
      { traineeId: 'zh-1', rank: 2, totalViews: '2,100,500', hourlyGrowth: '8,400', likes: '150,000', comments: '18,200', videoUrl: '#' },
      { traineeId: 'sm-1', rank: 3, totalViews: '1,890,000', hourlyGrowth: '12,100', likes: '89,000', comments: '9,400', videoUrl: '#' },
      { traineeId: 'hyj-1', rank: 4, totalViews: '1,500,000', hourlyGrowth: '4,100', likes: '70,000', comments: '5,000', videoUrl: '#' },
    ]
  },
  {
    id: 'position',
    title: 'Position Battle',
    subtitle: 'YouTube View Ranking',
    date: '2024.08.20',
    description: 'セカンドミッション。ポジション評価における各練習生の個別の反響を、増加率から分析します。',
    items: [
      { traineeId: 'shb-1', rank: 1, totalViews: '1,950,000', hourlyGrowth: '5,500', likes: '98,000', comments: '10,200', videoUrl: '#' },
      { traineeId: 'zh-1', rank: 2, totalViews: '1,820,000', hourlyGrowth: '6,200', likes: '76,000', comments: '6,800', videoUrl: '#' },
    ]
  }
];
