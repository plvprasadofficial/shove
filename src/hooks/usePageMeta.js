import { useEffect } from 'react';
const defaultDescription = 'SHOVE is a vertical media production studio creating promotional reels, UGC, event content, and brand campaigns for brands and creators.';
export default function usePageMeta(title, description = defaultDescription) {
  useEffect(() => {
    document.title = `${title} — SHOVE`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = description;
  }, [title, description]);
}
