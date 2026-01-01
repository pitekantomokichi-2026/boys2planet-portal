import { NextResponse } from 'next/server';

export async function GET() {
  const VIDEO_ID = 'aLBo0oJqBXI';
  const API_KEY = process.env.YOUTUBE_API_KEY;

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${VIDEO_ID}&key=${API_KEY}`,
      { next: { revalidate: 3600 } } // 1時間（3600秒）ごとにキャッシュを更新
    );
    const data = await res.json();
    const views = data.items[0].statistics.viewCount;
    return NextResponse.json({ views: parseInt(views) });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}