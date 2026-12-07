import { getPublicPage } from '@/libs/pageData';
import { shareCard } from '@/components/brand/cards';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Mero Link profile';

export default async function Image({ params }) {
  const { uri } = await params;
  const data = await getPublicPage(uri);
  return shareCard({ uri, data });
}
