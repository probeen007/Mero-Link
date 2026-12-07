// src/libs/videoExtractor.js
// Handle video/audio URL extraction, validation, and thumbnail generation

/**
 * Extract media information from a URL. Only real YouTube, Vimeo, Spotify and
 * TikTok URLs pass: the URL is parsed, the host must match exactly, the path is
 * anchored, and the embed URL is rebuilt from provider + validated ID only.
 * Anything else (other hosts, look-alikes, data:, javascript:) returns null.
 */
const YT_HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com']);
const TT_HOSTS = new Set(['tiktok.com', 'www.tiktok.com']);
const YT_ID = /^[a-zA-Z0-9_-]{11}$/;

export function extractVideoInfo(url) {
  if (!url || typeof url !== 'string') return null;

  let u;
  try { u = new URL(url.trim()); } catch { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  if (u.username || u.password || u.port) return null;
  const host = u.hostname.toLowerCase();
  const path = u.pathname.replace(/\/+$/, '');
  let m;

  let ytId = null;
  if (host === 'youtu.be') ytId = path.slice(1);
  else if (YT_HOSTS.has(host)) {
    if (path === '/watch') ytId = u.searchParams.get('v');
    else if ((m = path.match(/^\/embed\/([^/]+)$/))) ytId = m[1];
  }
  if (ytId && YT_ID.test(ytId)) {
    return {
      platform: 'youtube',
      videoId: ytId,
      thumbnail: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      embedUrl: `https://www.youtube.com/embed/${ytId}`,
      title: `YouTube Video ${ytId.substring(0, 5)}`,
    };
  }

  if (host === 'vimeo.com' || host === 'www.vimeo.com' || host === 'player.vimeo.com') {
    m = path.match(host === 'player.vimeo.com' ? /^\/video\/(\d{1,12})$/ : /^\/(\d{1,12})$/);
    if (m) {
      return {
        platform: 'vimeo',
        videoId: m[1],
        thumbnail: `https://vimeo.com/api/v2/video/${m[1]}.json`,
        embedUrl: `https://player.vimeo.com/video/${m[1]}`,
        title: `Vimeo Video ${m[1]}`,
      };
    }
  }

  if (host === 'open.spotify.com') {
    m = path.match(/^\/(?:embed\/)?(track|playlist|album|artist|show|episode)\/([a-zA-Z0-9]{1,40})$/);
    if (m) {
      return {
        platform: 'spotify',
        videoId: m[2],
        thumbnail: '', // Styled natively in UI
        embedUrl: `https://open.spotify.com/embed/${m[1]}/${m[2]}`,
        title: `Spotify ${m[1].charAt(0).toUpperCase() + m[1].slice(1)}`,
      };
    }
  }

  if (TT_HOSTS.has(host)) {
    m = path.match(/^\/@[a-zA-Z0-9_.]+\/video\/(\d{1,25})$/) || path.match(/^\/(?:v|embed\/v2)\/(\d{1,25})$/);
    if (m) {
      return {
        platform: 'tiktok',
        videoId: m[1],
        thumbnail: '', // Styled natively in UI
        embedUrl: `https://www.tiktok.com/embed/v2/${m[1]}`,
        title: 'TikTok Video',
      };
    }
  }

  return null;
}

/**
 * Get thumbnail URL (handles Vimeo async fetch)
 */
export async function getThumbnailUrl(videoInfo) {
  if (!videoInfo) return '';

  if (videoInfo.platform === 'youtube') {
    return videoInfo.thumbnail;
  }

  if (videoInfo.platform === 'vimeo') {
    try {
      const response = await fetch(videoInfo.thumbnail);
      const data = await response.json();
      return data[0]?.thumbnail_large || data[0]?.thumbnail_medium || '';
    } catch (error) {
      console.error('Failed to fetch Vimeo thumbnail:', error);
      return '';
    }
  }

  return '';
}

/**
 * Generate unique video ID
 */
export function generateVideoId() {
  return `vid_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Canonical embed URL for a supported video URL, or '' when it is not one.
 */
export function sanitizeVideoUrl(url) {
  return extractVideoInfo(url)?.embedUrl || '';
}
