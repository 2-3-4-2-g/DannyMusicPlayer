export function parseVideoId(url: string): string | null {
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[7].length === 11) ? match[7] : null;
}

export async function fetchMetadata(videoId: string) {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  // Using noembed.com as a CORS-friendly oEmbed proxy
  const response = await fetch(`https://noembed.com/embed?url=${url}`);
  const data = await response.json();
  
  if (data.error) throw new Error('Video not found');
  
  return {
    title: data.title,
    channelTitle: data.author_name,
    thumbnailUrl: data.thumbnail_url,
    durationSec: 0 // Duration is not available via oEmbed
  };
}
