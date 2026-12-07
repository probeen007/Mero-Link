import { Event } from '@/models/Event';
import dbConnect from '@/libs/mongoClient';
import { getPublicPage } from '@/libs/pageData';
import { SOCIAL_MAP, socialHref } from '@/libs/socials';
import { logger } from '@/libs/logger';
import { rateLimit } from '@/libs/rateLimit';
import { badRequest, created, serverError, tooManyRequests } from '@/libs/apiResponse';

// Browsers normalise a.href (trailing slash, case of host), so compare both raw and normalised forms.
const norm = (u) => { try { return new URL(u).href; } catch { return u; } };

const clickRateLimit = rateLimit(600, 5 * 60 * 1000);

function correlationId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function POST(req) {
  const cid = correlationId();
  const start = performance.now();

  try {
    if (!clickRateLimit(req)) {
      return tooManyRequests('Too many requests', { success: false, cid });
    }

    const url = new URL(req.url);
    const encoded = url.searchParams.get('url');
    const page = url.searchParams.get('page');

    if (!encoded || !page) {
      logger.warn('click route missing params', { cid, hasEncoded: !!encoded, page });
      return badRequest('Missing parameters', { success: false, cid });
    }

    if (typeof page !== 'string' || page.length > 120 || encoded.length > 2800) {
      return badRequest('Invalid page parameter', { success: false, cid });
    }

    let clickedLink = '';
    try {
      clickedLink = Buffer.from(encoded, 'base64').toString('utf8');
    } catch (e) {
      logger.warn('click route invalid base64', { cid, encoded });
      return badRequest('Invalid link encoding', { success: false, cid });
    }

    if (!clickedLink || clickedLink.length > 2000) {
      return badRequest('Invalid link value', { success: false, cid });
    }

    // Only record clicks on a real page, on one of that page's own link or social URLs.
    const data = await getPublicPage(page);
    if (!data) return badRequest('Unknown page', { success: false, cid });
    const { links, buttons } = data.page;
    const allowed = new Set();
    for (const l of links) if (l.type !== 'header' && l.url) allowed.add(l.url).add(norm(l.url));
    for (const [k, v] of Object.entries(buttons)) if (Object.hasOwn(SOCIAL_MAP, k) && v) { const h = socialHref(k, v); allowed.add(h).add(norm(h)); }
    if (!allowed.has(clickedLink)) return badRequest('Unknown link', { success: false, cid });

    await dbConnect();
    await Event.create({ type: 'click', uri: clickedLink, page: data.page.uri });
    const ms = (performance.now() - start).toFixed(2);
    logger.debug('click event logged', { cid, page, uri: clickedLink, ms });
    return created({ success: true, cid });
  } catch (error) {
    const ms = (performance.now() - start).toFixed(2);
    logger.error('click route error', { cid, error: error.message, ms });
    return serverError('Internal server error', { success: false, cid });
  }
}
