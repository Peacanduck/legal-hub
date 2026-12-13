import { PARITY_APP_ORIGIN, PARITY_DOCS } from './site';

// Copy and data for the Parity landing page. Every claim here is one the
// Parity repo makes (README.md and CONTEXT.md in github.com/Peacanduck/parity),
// mostly in its own words. Two things are deliberately absent: the trade fee
// (built, switched off) and Parity Pro (planned, not built). Change a claim
// there first.

export const LINKS = {
  apk: 'https://github.com/Peacanduck/parity/releases/latest',
  github: 'https://github.com/Peacanduck/parity',
  privacy: PARITY_DOCS.privacy,
  terms: PARITY_DOCS.terms,
  coingecko: 'https://www.coingecko.com',
};

/** The Parity API's asset list (CORS is open on /v1/*). The page reads it
 *  once, for the two counts. Never call /compare from here: each call spends
 *  Jupiter quotes that the app's users share. */
export const ASSETS_URL = `${PARITY_APP_ORIGIN}/v1/assets`;

export interface Counts {
  /** Tokenized stocks, ETFs and metals on Solana. */
  assets: number;
  /** Those with two or more issuers. */
  multiIssuer: number;
}

/** The README's counts, shown until the live list answers, and if it never does. */
export const FALLBACK_COUNTS: Counts = { assets: 786, multiIssuer: 251 };

/** SanDisk after its 8-for-1 split, checked live on 11 December 2026
 *  (CONTEXT.md). "Listed" is the token's pool price; "per share" is from a
 *  live $100 quote, divided by the shares the token holds. */
export const SANDISK = {
  checked: '11 December 2026',
  rows: [
    { issuer: 'xStocks', listed: 694.23, perShare: 86.76 },
    { issuer: 'Ondo', listed: 1298.83, perShare: 86.68 },
    { issuer: 'Backpack', listed: 86.74, perShare: 86.67 },
  ],
};

export interface Step {
  title: string;
  body: string;
}

export const STEPS: Step[] = [
  {
    title: 'Compare issuers per share',
    body: 'Pick a stock, ETF or metal. Parity gets a live quote from every issuer, divides by the shares each token really holds on-chain, and marks the lowest price per share. A quote more than 5% from CoinGecko’s tokenized market price is shown as unverified and never ranked.',
  },
  {
    title: 'Practice with no funds',
    body: 'Trades start in practice mode. Connect your wallet and pick an amount: the wallet signs a receipt at the live price, and no money moves.',
  },
  {
    title: 'Buy with one approval',
    body: 'Tap the issuer with the lowest price per share, or any other, and switch to real money. Fees are shown before you sign. You approve once in your wallet, and Parity sends the trade through Jupiter.',
  },
];

export interface Screen {
  src: string;
  title: string;
  caption: string;
  alt: string;
}

/** From the signed release APK on an Android emulator (the README's screenshots). */
export const SCREENS: Screen[] = [
  {
    src: '/parity/discover.png',
    title: 'Discover',
    caption: 'Tokenized stocks, ETFs and metals, with how many issuers sell each.',
    alt: 'Parity’s Discover screen: 786 assets on Solana, 251 with 2 or more issuers, and a list of assets such as Gold, Nvidia and SpaceX with their issuer count.',
  },
  {
    src: '/parity/compare.png',
    title: 'Compare',
    caption: 'SanDisk priced per share at three issuers, the lowest marked.',
    alt: 'Parity’s comparison for SanDisk: Backpack Securities at $86.18 per share, marked lowest price, then xStocks at $86.34 and Ondo Finance at $86.43.',
  },
  {
    src: '/parity/trade.png',
    title: 'Trade',
    caption: 'A practice buy of $100 of SanDisk from Backpack. No money moves.',
    alt: 'Parity’s trade screen: a $100 practice buy of SNDK, about 1.1601 SNDK at $86.20 per share, issued by Backpack Securities, with Jupiter’s 0.10% fee shown.',
  },
];

export interface Feature {
  title: string;
  body: string;
}

/** "How Solana Mobile is used", in the README's words. */
export const SEEKER: Feature[] = [
  {
    title: 'Seeker Connect',
    body: 'On a Seeker, Connect with Seeker goes straight to the phone’s own wallet with no wallet chooser. Use another wallet falls back to Mobile Wallet Adapter, which offers Phantom, Jupiter and others.',
  },
  {
    title: 'Mobile Wallet Adapter',
    body: 'Connect, sign a message (the practice receipt) and sign a transaction (a real trade). Wallets show “Verification successful” and Parity’s icon when you connect.',
  },
  {
    title: 'Seeker Genesis Token',
    body: 'A wallet holding one shows a “Seeker verified” badge in Portfolio, and gets 10 price alerts instead of 3.',
  },
  {
    title: '.skr names',
    body: 'Portfolio shows the wallet’s primary .skr name next to its address.',
  },
  {
    title: 'SKR',
    body: 'Portfolio shows your SKR balance in dollars, and a buy can be paid with SKR.',
  },
];

/** The README's "Try it in five minutes", for anyone rather than judges. */
export const TRY_IT: string[] = [
  'Download the APK from the latest release and open it.',
  'Use any wallet that supports Mobile Wallet Adapter, such as the Seeker’s own wallet, Phantom or Solflare.',
  'Tap a stock such as Nvidia or SanDisk, and look at Price per share.',
  'Tap an issuer, connect your wallet, then tap Practice buy and approve the message.',
  'Tap See portfolio: the trade is under Practice trades.',
];
