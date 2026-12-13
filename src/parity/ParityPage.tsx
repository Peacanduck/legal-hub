import './theme';

import { LINKS, SANDISK, SCREENS, SEEKER, STEPS, TRY_IT } from './content';
import { useAssetCounts, usePageChrome } from './hooks';
import { HUB_HREF } from './site';

const ICON = '/parity-icon.png';

const whole = new Intl.NumberFormat('en-US');
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const LOWEST = Math.min(...SANDISK.rows.map((r) => r.perShare));

export const ParityPage = () => {
  usePageChrome('Parity: the real price per share, across every issuer');
  const counts = useAssetCounts();
  const assets = whole.format(counts.assets);
  const multiIssuer = whole.format(counts.multiIssuer);

  return (
    <div className="pa">
      <a className="pa-skip" href="#main">
        Skip to content
      </a>

      <header className="pa-top">
        <div className="pa-wrap pa-top-inner">
          <a className="pa-brand" href="#top" aria-label="Parity, back to top">
            <img src={ICON} alt="" width={28} height={28} />
            <span>Parity</span>
          </a>
          <nav className="pa-nav" aria-label="Page">
            <a href="#problem">The problem</a>
            <a href="#how">How it works</a>
            <a href="#seeker">Seeker</a>
            <a href="#practice">Practice mode</a>
          </nav>
          <a className="pa-btn pa-btn--primary pa-btn--small" href={LINKS.apk}>
            <span>
              Download<span className="pa-hide-narrow"> the APK</span>
            </span>
          </a>
        </div>
      </header>

      <main id="main">
        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="pa-hero" id="top" aria-labelledby="pa-title">
          <div className="pa-wrap pa-hero-inner">
            <img className="pa-hero-icon" src={ICON} alt="" width={72} height={72} />
            <p className="pa-eyebrow">For Solana Mobile, built for the Seeker</p>
            <h1 className="pa-h1" id="pa-title">
              <span className="pa-h1-line">The real price per share, </span>
              across every issuer
            </h1>
            <p className="pa-lede">
              The same stock is sold on Solana by several issuers, and their prices can&rsquo;t be compared, because
              one token isn&rsquo;t always one share.
            </p>
            <div className="pa-cta">
              <a className="pa-btn pa-btn--primary" href={LINKS.apk}>
                <DownloadGlyph />
                Download the APK
              </a>
              <a className="pa-btn pa-btn--ghost" href={LINKS.github}>
                <GitHubGlyph />
                View on GitHub
              </a>
            </div>
            <p className="pa-note">
              An Android app for people outside the US who already use a Solana wallet.
            </p>

            <dl className="pa-stats">
              <div>
                <dt>tokenized stocks, ETFs and metals on Solana</dt>
                <dd className="pa-num">{assets}</dd>
              </div>
              <div>
                <dt>of them with two or more issuers</dt>
                <dd className="pa-num">{multiIssuer}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ── The problem ────────────────────────────────────── */}
        <section className="pa-section" id="problem" aria-labelledby="pa-problem">
          <div className="pa-wrap pa-split">
            <div>
              <p className="pa-kicker">The problem</p>
              <h2 className="pa-h2" id="pa-problem">
                One token isn&rsquo;t always one share
              </h2>
              <p className="pa-body">
                The same stock is sold on Solana by several issuers, such as xStocks, Ondo and Backpack. Splits and
                reinvested dividends change how many shares a token holds, so the listed prices can&rsquo;t be compared.
              </p>
              <p className="pa-body">
                After SanDisk&rsquo;s 8-for-1 split, xStocks&rsquo; token listed at <span className="pa-num">$694.23</span>,
                Ondo&rsquo;s at <span className="pa-num">$1,298.83</span> and Backpack&rsquo;s at{' '}
                <span className="pa-num">$86.74</span>, yet all three cost about{' '}
                <strong className="pa-num">$86.70</strong> per share.
              </p>
              <p className="pa-body">
                Of the <strong className="pa-num">{assets}</strong> tokenized stocks, ETFs and metals on Solana,{' '}
                <strong className="pa-num">{multiIssuer}</strong> have two or more issuers.
              </p>
            </div>

            <figure className="pa-card pa-sandisk">
              <figcaption className="pa-sandisk-head">
                <strong>SanDisk, after its 8-for-1 split</strong>
                <span>Checked {SANDISK.checked}</span>
              </figcaption>
              <table className="pa-table">
                <thead>
                  <tr>
                    <th scope="col">Issuer</th>
                    <th scope="col">Listed price</th>
                    <th scope="col">Price per share</th>
                  </tr>
                </thead>
                <tbody>
                  {SANDISK.rows.map((row) => {
                    const lowest = row.perShare === LOWEST;
                    return (
                      <tr key={row.issuer} className={lowest ? 'is-lowest' : undefined}>
                        <th scope="row">{row.issuer}</th>
                        <td className="pa-num pa-listed">{usd.format(row.listed)}</td>
                        <td className="pa-num pa-per-share">
                          <span>{usd.format(row.perShare)}</span>
                          {lowest && (
                            <span className="pa-lowest">
                              Lowest<span className="pa-hide-narrow"> price per share</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="pa-foot">
                Listed price is the token&rsquo;s price in its pools. Price per share is from a live $100 quote at each
                issuer, divided by the shares the token holds.
              </p>
            </figure>
          </div>
        </section>

        {/* ── How it works ───────────────────────────────────── */}
        <section className="pa-section" id="how" aria-labelledby="pa-how">
          <div className="pa-wrap">
            <p className="pa-kicker">How it works</p>
            <h2 className="pa-h2" id="pa-how">
              Compare, practice, then buy
            </h2>
            <ol className="pa-steps">
              {STEPS.map((step, i) => (
                <li key={step.title} className="pa-card pa-step">
                  <span className="pa-step-n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="pa-formula">
              <span className="pa-formula-label">Price per share</span>
              <span className="pa-formula-eq">
                = dollars paid &divide; (tokens received &times; shares per token)
              </span>
              <span className="pa-formula-note">Shares per token comes from each token&rsquo;s on-chain multiplier.</span>
            </p>
          </div>
        </section>

        {/* ── Screens ────────────────────────────────────────── */}
        <section className="pa-section" id="screens" aria-labelledby="pa-screens">
          <div className="pa-wrap">
            <p className="pa-kicker">The app</p>
            <h2 className="pa-h2" id="pa-screens">
              Discover, compare and trade
            </h2>
            <p className="pa-body">From the signed release APK on an Android emulator.</p>
          </div>
          <ul className="pa-phones" aria-label="Screenshots">
            {SCREENS.map((s) => (
              <li key={s.src}>
                <figure>
                  <div className="pa-phone">
                    <img src={s.src} alt={s.alt} width={540} height={1200} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>
                    <strong>{s.title}</strong>
                    <span>{s.caption}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Built for Seeker ───────────────────────────────── */}
        <section className="pa-section" id="seeker" aria-labelledby="pa-seeker">
          <div className="pa-wrap">
            <p className="pa-kicker">Solana Mobile</p>
            <h2 className="pa-h2" id="pa-seeker">
              Built for the Seeker
            </h2>
            <p className="pa-body">
              Parity uses the Seeker&rsquo;s own wallet, Genesis Token and .skr names, and works with any wallet that
              supports Mobile Wallet Adapter.
            </p>
            <ul className="pa-features">
              {SEEKER.map((f) => (
                <li key={f.title} className="pa-card pa-feature">
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Practice mode ──────────────────────────────────── */}
        <section className="pa-section" id="practice" aria-labelledby="pa-practice">
          <div className="pa-wrap pa-split">
            <div>
              <p className="pa-kicker">Practice mode</p>
              <h2 className="pa-h2" id="pa-practice">
                Try it with no funds
              </h2>
              <p className="pa-body">
                Practice mode is the default, so nobody spends money by accident. A practice trade uses the live price
                and your wallet&rsquo;s signature: the wallet signs a receipt, and no money moves.
              </p>
              <p className="pa-body">
                Practice trades and price alerts are saved on your phone only. Practice mode works everywhere, including
                where real trades aren&rsquo;t available.
              </p>
            </div>

            <div className="pa-card pa-try">
              <h3>Try it in five minutes</h3>
              <ol>
                {TRY_IT.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
              <div className="pa-cta pa-cta--start">
                <a className="pa-btn pa-btn--primary" href={LINKS.apk}>
                  <DownloadGlyph />
                  Download the APK
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="pa-footer">
        <div className="pa-wrap pa-footer-inner">
          <div className="pa-footer-brand">
            <a className="pa-brand" href="#top" aria-label="Parity, back to top">
              <img src={ICON} alt="" width={28} height={28} />
              <span>Parity</span>
            </a>
            <p>
              <a href={LINKS.coingecko}>Data provided by CoinGecko</a>
              <span aria-hidden="true"> &middot; </span>
              <span className="pa-sr">. </span>
              Live quotes from Jupiter
            </p>
          </div>

          <nav className="pa-footer-links" aria-label="Parity">
            <a href={LINKS.privacy}>Privacy</a>
            <a href={LINKS.terms}>Terms</a>
            <a href={LINKS.github}>GitHub</a>
          </nav>

          <div className="pa-footer-notes">
            <p>
              Real trades aren&rsquo;t available in some countries, including the United States. Practice mode works
              everywhere.
            </p>
            <p>Parity shows facts, not advice.</p>
            <p>
              &copy; {new Date().getFullYear()} <a href={HUB_HREF}>Py Digital</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const DownloadGlyph = () => (
  <svg className="pa-glyph" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
    <path
      d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 15.5h12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GitHubGlyph = () => (
  <svg className="pa-glyph" viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
    />
  </svg>
);
