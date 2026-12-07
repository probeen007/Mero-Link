import { getPublicPage } from '@/libs/pageData';
import { shareCard, idCard } from '@/components/brand/cards';

// Stable download URL for a profile's share card (the OG image route itself
// gets a build-hashed path). ?variant=id returns the digital ID card.
export async function GET(req, { params }) {
  const { uri } = await params;
  const data = await getPublicPage(uri);
  const variant = new URL(req.url).searchParams.get('variant');
  return variant === 'id' ? idCard({ uri, data }) : shareCard({ uri, data });
}
