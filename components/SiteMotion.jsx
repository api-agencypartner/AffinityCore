'use client';
import { useEffect } from 'react';

/* Starts the page's animations after React has the markup in place. */
export default function SiteMotion({ page }) {
  useEffect(() => {
    import('@/lib/motion/start').then((m) => m.default(page));
  }, [page]);
  return null;
}
