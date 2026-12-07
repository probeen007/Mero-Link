'use client';
import toast from 'react-hot-toast';
import { PiCopyBold } from 'react-icons/pi';
import { Button } from '@/components/ui';
import { useEditor } from './EditorProvider';
import { markShared } from './storage';

export async function copyPageLink(uri) {
  try {
    await navigator.clipboard.writeText(`https://merolink.me/${uri}`);
    toast.success('Link copied');
    markShared(uri);
  } catch {
    toast.error('Could not copy');
  }
}

export default function CopyLinkButton({ children = 'Copy your link', ...props }) {
  const { uri } = useEditor();
  return <Button onClick={() => copyPageLink(uri)} {...props}><PiCopyBold aria-hidden /> {children}</Button>;
}
