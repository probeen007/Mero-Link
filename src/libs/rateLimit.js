// src/libs/rateLimit.js
const rateLimitMap = new Map();

export function rateLimit(limit = 100, windowMs = 15 * 60 * 1000) {
  return function(request) {
    const ip = getClientIP(request);
    const now = Date.now();
    const windowStart = now - windowMs;
    
    // Clean up old entries
    const requestData = rateLimitMap.get(ip) || [];
    const validRequests = requestData.filter(timestamp => timestamp > windowStart);
    
    if (validRequests.length >= limit) {
      return false; // Rate limit exceeded
    }
    
    // Add current request
    validRequests.push(now);
    rateLimitMap.set(ip, validRequests);
    
    return true; // Request allowed
  };
}

// Trust only headers the platform sets itself. On Vercel the edge overwrites x-real-ip with the
// connecting client's address; a client-sent value never reaches us. Self-hosting: your reverse
// proxy MUST set x-real-ip (nginx: proxy_set_header X-Real-IP $remote_addr), otherwise every
// request shares the 'unknown' bucket. A raw client-controlled forwarding header is deliberately not read.
function getClientIP(request) {
  return request.headers.get('x-real-ip') || request.headers.get('cf-connecting-ip') || 'unknown';
}

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now();
  const cutoff = now - (60 * 60 * 1000); // 1 hour ago
  
  for (const [ip, timestamps] of rateLimitMap.entries()) {
    const validTimestamps = timestamps.filter(timestamp => timestamp > cutoff);
    if (validTimestamps.length === 0) {
      rateLimitMap.delete(ip);
    } else {
      rateLimitMap.set(ip, validTimestamps);
    }
  }
}, 10 * 60 * 1000); // Clean every 10 minutes
