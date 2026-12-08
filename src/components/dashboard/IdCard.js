'use client';
import { useState } from 'react';
import { SITE_HOST, SITE_URL } from '@/libs/site';
import toast from 'react-hot-toast';
import { PiDownloadSimpleBold, PiShareNetworkBold } from 'react-icons/pi';
import { Button, Skeleton } from '@/components/ui';
import { useEditor } from './EditorProvider';
import { markShared } from './storage';
import { copyPageLink } from './CopyLink';

// The image comes from /api/card/<uri>?variant=id (built by the brand ticket); this only links to it.
export default function IdCard() {
  const { uri } = useEditor();
  const src = `/api/card/${uri}?variant=id`;
  const [loaded, setLoaded] = useState(false);

  const share = async () => {
    const url = `${SITE_URL}/${uri}`;
    try {
      if (navigator.canShare) {
        const blob = await (await fetch(src)).blob();
        const file = new File([blob], `merolink-${uri}-id.png`, { type: blob.type || 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'My digital ID', url });
          markShared(uri);
          return;
        }
      }
      if (navigator.share) {
        await navigator.share({ title: 'My digital ID', url });
        markShared(uri);
      } else {
        await copyPageLink(uri);
      }
    } catch (e) {
      if (e?.name !== 'AbortError') toast.error('Could not share');
    }
  };

  return (
    <section aria-labelledby="id-h" className="grid gap-5 rounded-panel border border-line bg-surface p-5 sm:grid-cols-[minmax(0,260px)_1fr] sm:items-center sm:p-6">
      <div className="relative">
        {!loaded && <Skeleton className="absolute inset-0 min-h-40" />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`Digital ID card for ${SITE_HOST}/${uri}, with a QR code to your page`} onLoad={() => setLoaded(true)}
          className="relative w-full rounded-tile border border-line shadow-lift" />
      </div>
      <div className="grid gap-3">
        <h2 id="id-h" className="font-display text-xl font-bold">Your digital ID</h2>
        <p className="text-sm text-muted">Your name, photo and a QR code on one card. Print it, post it or send it, and people can scan to find all of you.</p>
        <div className="flex flex-wrap gap-2">
          <Button href={src} download={`merolink-${uri}-id.png`}><PiDownloadSimpleBold aria-hidden /> Download</Button>
          <Button variant="secondary" onClick={share}><PiShareNetworkBold aria-hidden /> Share</Button>
        </div>
      </div>
    </section>
  );
}
