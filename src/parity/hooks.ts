import { useEffect, useState } from 'react';
import { getAppById } from '../data/apps';
import { usePageHead } from '../hooks/usePageHead';
import { ASSETS_URL, FALLBACK_COUNTS, type Counts } from './content';

const PARITY_FAVICON = getAppById('parity')?.favicon;
const THEME_COLOR = '#0c131f';

/**
 * Tab title and icon, the body marker class (`pa-page`) that gives overscroll
 * the page's colour, and the browser-chrome colour on Android. All of it
 * resets when the page unmounts, so the rest of the hub is untouched.
 */
export function usePageChrome(title: string) {
  usePageHead({ icon: PARITY_FAVICON, title });

  useEffect(() => {
    document.body.classList.add('pa-page');
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    const previous = meta.content;
    meta.content = THEME_COLOR;
    return () => {
      document.body.classList.remove('pa-page');
      if (created) meta.remove();
      else meta.content = previous;
    };
  }, []);
}

const isCountable = (a: unknown): a is { solanaIssuers: number } =>
  typeof a === 'object' && a !== null && typeof (a as { solanaIssuers?: unknown }).solanaIssuers === 'number';

/**
 * The live asset counts from the Parity API, read once per visit. Until it
 * answers, and if it fails, is slow or looks wrong, the README's counts
 * stand in, so the page never shows a gap.
 */
export function useAssetCounts(): Counts {
  const [counts, setCounts] = useState<Counts>(FALLBACK_COUNTS);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);

    fetch(ASSETS_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: unknown) => {
        const list = (data as { assets?: unknown } | null)?.assets;
        if (!Array.isArray(list) || list.length === 0 || !list.every(isCountable)) return;
        const multiIssuer = list.filter((a) => a.solanaIssuers > 1).length;
        setCounts({ assets: list.length, multiIssuer });
      })
      .catch(() => {
        // Offline, blocked or slow: keep the README's counts.
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return counts;
}
