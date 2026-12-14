import { BanijyiqWildDeck } from "@/components/BanijyiqWildDeck";

const VIPER_BYTE_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.viperbyte.app&pcampaignid=web_share";

const viperScreens = [
  {
    src: "/images/screen2.jpeg",
    tag: "Retro Console",
    title: "Snake, Remixed",
    desc: "Classic handheld D-pad controls on modern screens.",
  },
  {
    src: "/images/screen3.jpeg",
    tag: "High Scores",
    title: "Eat. Grow. Win!",
    desc: "Unlock medals and chase your longest run.",
  },
  {
    src: "/images/screen4.jpeg",
    tag: "8 Modes",
    title: "8 Ways to Play",
    desc: "Classic, Stage, Time, Maze, Portal, Poison, Darkness & Bomb Miner.",
  },
  {
    src: "/images/screen5.jpeg",
    tag: "Themes",
    title: "Seasonal Packs",
    desc: "Festive visual skins for special occasions.",
  },
  {
    src: "/images/screen6.jpeg",
    tag: "Stealth Unlock",
    title: "Your Secret Key",
    desc: "A custom 4-arrow D-pad combo opens your private chat.",
  },
  {
    src: "/images/screen7.jpeg",
    tag: "Instants",
    title: "Snap & Share",
    desc: "Quick photo instants and reactions for buddies.",
  },
  {
    src: "/images/screen8.jpeg",
    tag: "Encrypted",
    title: "Chat in Secret",
    desc: "End-to-end encrypted messaging with the Signal Protocol.",
  },
  {
    src: "/images/screen9.jpeg",
    tag: "Vault Lock",
    title: "Locked Tight",
    desc: "Fingerprint, PIN, idle lock, and Panic Shake protection.",
  },
];

const pillars = [
  {
    num: "01",
    title: "Mother Brand Focus",
    detail:
      "M.A.D.S. India unites commercial billing precision and privacy-first arcade social apps under one roof.",
    tint: "",
  },
  {
    num: "02",
    title: "Built Without Bloat",
    detail:
      "Clear GST & stock workflows in BANIJYIQ, and instant retro play + secret messaging in VIPER BYTE.",
    tint: "tint-cyan",
  },
  {
    num: "03",
    title: "Crafted in India",
    detail:
      "Designed and engineered in India with reliable performance and thoughtful visual craft.",
    tint: "tint-warm",
  },
];

function GooglePlayIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.77 1.77 0 0 1-.41-1.138V2.952c0-.43.153-.833.41-1.138zm11.24 11.243l2.63 2.63-9.73 5.568 7.1-8.198zm3.74-3.74l3.18 1.82c.97.555.97 1.945 0 2.5l-3.18 1.82-2.96-2.96 2.96-3.18zm-10.84-6.97l9.73 5.568-2.63 2.63-7.1-8.198z" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="header-bar">
          <a href="#top" className="mads-logo-pill" aria-label="MADS India Home">
            <img
              src="/images/mads-logo.png"
              alt="M.A.D.S. India Logo"
              width={130}
              height={36}
            />
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#products">Products</a>
            <a href="#screens">Screens</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            href={VIPER_BYTE_PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
          >
            Get Viper Byte
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container">
            <div className="hero-pill">
              <span className="pill-dot" />
              <span>M.A.D.S. INDIA — ONE HOUSE, TWO APPS</span>
            </div>

            <h1>
              Software built with
              <br />
              <em>fresh</em> precision.
            </h1>

            <p className="hero-desc">
              M.A.D.S. India is the mother brand powering smart commerce through{" "}
              <strong>BANIJYIQ</strong> and retro snake + encrypted secret
              chat through <strong>VIPER BYTE</strong>.
            </p>

            <div className="hero-actions">
              <a
                href={VIPER_BYTE_PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-juicy"
              >
                <GooglePlayIcon />
                <span>Get VIPER BYTE on Google Play</span>
              </a>
              <a href="#banijyiq" className="btn btn-juicy">
                Explore BANIJYIQ
              </a>
            </div>

            <div className="bento-strip">
              <div className="glass-box bento-card tint-warm">
                <div className="bento-top">
                  <span className="bento-kicker">MOTHER BRAND</span>
                  <div className="mads-logo-pill">
                    <img
                      src="/images/mads-logo.png"
                      alt="M.A.D.S. India"
                      width={92}
                      height={26}
                    />
                  </div>
                </div>
                <div>
                  <h2>M.A.D.S. Studio</h2>
                  <p>
                    Independent software house building sharp business tools and
                    playful privacy-first social apps.
                  </p>
                </div>
              </div>

              <a href="#banijyiq" className="glass-box bento-card">
                <div className="bento-top">
                  <span className="bento-kicker">01 · COMMERCE</span>
                  <div className="app-squircle">
                    <img
                      src="/images/banijiq-logo.jpeg"
                      alt="BANIJYIQ Logo"
                      width={44}
                      height={44}
                    />
                  </div>
                </div>
                <div>
                  <h2>BANIJYIQ</h2>
                  <p>
                    Billing software and live stock inventory management built
                    for speed.
                  </p>
                </div>
              </a>

              <a href="#viper-byte" className="glass-box bento-card tint-cyan">
                <div className="bento-top">
                  <span className="bento-kicker">02 · ARCADE &amp; SECRET CHAT</span>
                  <div className="app-squircle">
                    <img
                      src="/images/viper-byte-icon.jpeg"
                      alt="VIPER BYTE Icon"
                      width={44}
                      height={44}
                    />
                  </div>
                </div>
                <div>
                  <h2>VIPER BYTE</h2>
                  <p>
                    Play retro Snake across 8 modes, unlock secret Signal chat
                    with a D-pad combo.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>

        <section id="products" className="section-block">
          <div className="container">
            <div className="section-header">
              <h2>
                Two distinct apps, <em>one</em> studio
              </h2>
              <p>
                Built under M.A.D.S. India — from GST billing &amp; stock
                control to arcade snake &amp; end-to-end encrypted chat.
              </p>
            </div>

            <div className="apps-stack">
              {/* 01 BANIJYIQ */}
              <article id="banijyiq" className="glass-box app-panel">
                <div className="app-copy">
                  <div className="app-identity">
                    <div className="app-squircle">
                      <img
                        src="/images/banijiq-logo.jpeg"
                        alt="BANIJYIQ Logo"
                        width={54}
                        height={54}
                      />
                    </div>
                    <div>
                      <span className="app-badge">01 · Billing &amp; Stock</span>
                      <h3>BANIJYIQ</h3>
                    </div>
                  </div>

                  <p>
                    POS billing, stock &amp; menu control, staff attendance, and
                    live reports built for cafes and retail teams — works
                    offline first and syncs encrypted to the cloud.
                  </p>

                  <div className="gradient-mini-grid">
                    <div className="gradient-mini-box">
                      <strong>Bill In Seconds</strong>
                      <span>Cash, UPI, card &amp; receipt print</span>
                    </div>
                    <div className="gradient-mini-box">
                      <strong>Menu &amp; Stock Control</strong>
                      <span>Sizes, add-ons &amp; sold-out toggle</span>
                    </div>
                    <div className="gradient-mini-box">
                      <strong>Team &amp; PIN Attendance</strong>
                      <span>Role access, shifts &amp; clock-in</span>
                    </div>
                    <div className="gradient-mini-box">
                      <strong>Offline-First Sync</strong>
                      <span>Saved locally, encrypted upload</span>
                    </div>
                  </div>

                  <div className="app-actions-row">
                    <a href="#contact" className="btn btn-juicy">
                      Request BANIJYIQ Demo
                    </a>
                    <span className="app-status">
                      Business Suite · POS &amp; Inventory
                    </span>
                  </div>
                </div>

                <div className="preview-frame">
                  <div className="frame-bar">
                    <div className="frame-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                    <span>banijyiq · billing, staff &amp; reports</span>
                  </div>
                  <div className="frame-img-wrap">
                    <img
                      src="/images/banijyiq-main.jpeg"
                      alt="Banijyiq — Billing, Staff and Reports for Restaurants"
                      width={1280}
                      height={640}
                    />
                  </div>
                </div>
              </article>

              {/* 02 VIPER BYTE */}
              <article id="viper-byte" className="glass-box app-panel alt tint-cyan">
                <div className="preview-frame">
                  <div className="frame-bar">
                    <div className="frame-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                    <span>viper byte · play snake. chat in secret.</span>
                  </div>
                  <div className="frame-img-wrap">
                    <img
                      src="/images/screen1.jpeg"
                      alt="VIPER BYTE Play Snake Chat in Secret Banner"
                      width={1200}
                      height={750}
                    />
                  </div>
                </div>

                <div className="app-copy">
                  <div className="app-identity">
                    <div className="app-squircle">
                      <img
                        src="/images/viper-byte-icon.jpeg"
                        alt="VIPER BYTE App Icon"
                        width={54}
                        height={54}
                      />
                    </div>
                    <img
                      src="/images/viberbytetxt.png"
                      alt="VIPER BYTE"
                      className="viper-wordmark"
                      width={180}
                      height={52}
                    />
                  </div>

                  <span className="app-badge cyan">
                    02 · Snake Arcade &amp; Secret Chat
                  </span>

                  <p>
                    A real retro Snake game inside a handheld console — with a
                    hidden Signal-Protocol chat vault unlocked only by your
                    secret 4-arrow D-pad combo.
                  </p>

                  <div className="gradient-mini-grid">
                    <div className="gradient-mini-box">
                      <strong>8 Ways to Play</strong>
                      <span>Maze, Portal, Poison, Darkness &amp; more</span>
                    </div>
                    <div className="gradient-mini-box">
                      <strong>Secret D-Pad Combo</strong>
                      <span>Hidden vault behind the game</span>
                    </div>
                    <div className="gradient-mini-box">
                      <strong>Signal Protocol E2EE</strong>
                      <span>Private chats, no phone needed</span>
                    </div>
                    <div className="gradient-mini-box">
                      <strong>Panic Shake &amp; PIN</strong>
                      <span>Fingerprint lock + instant hide</span>
                    </div>
                  </div>

                  <div className="app-actions-row">
                    <a
                      href={VIPER_BYTE_PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-juicy"
                    >
                      <GooglePlayIcon />
                      <span>Download on Google Play</span>
                    </a>
                    <span className="app-status">Android · Live Release</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* BANIJYIQ Stacked Deck Showcase (getjuicy-style) */}
        <BanijyiqWildDeck />

        {/* VIPER BYTE Screens Showcase */}
        <section id="screens" className="section-block">
          <div className="container">
            <div className="section-header">
              <h2>
                Inside <em>VIPER BYTE</em>
              </h2>
              <p>
                Every mode, seasonal pack, secret D-pad key, and encrypted chat
                screen designed for speed and privacy.
              </p>
            </div>

            <div className="screens-grid">
              {viperScreens.map((screen, idx) => (
                <div
                  key={screen.src}
                  className={`glass-box screen-card ${
                    idx % 3 === 1
                      ? "tint-cyan"
                      : idx % 3 === 2
                        ? "tint-warm"
                        : ""
                  }`}
                >
                  <div className="screen-media">
                    <img
                      src={screen.src}
                      alt={`${screen.title} — ${screen.desc}`}
                      width={450}
                      height={800}
                    />
                  </div>
                  <div className="screen-meta">
                    <span>{screen.tag}</span>
                    <h3>{screen.title}</h3>
                    <p>{screen.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Juicy-Style VIPER BYTE Play Store Showcase Banner */}
        <section className="section-block">
          <div className="container">
            <div className="juicy-banner">
              <div className="juicy-left">
                <div className="juicy-app-icon">
                  <img
                    src="/images/viper-byte-icon.jpeg"
                    alt="VIPER BYTE Icon"
                    width={62}
                    height={62}
                  />
                </div>

                <h2>Play Snake. Chat in secret.</h2>
                <p>
                  8 retro arcade modes, instant snaps, and Signal-encrypted
                  private chats unlocked by your secret D-pad combo.
                </p>

                <a
                  href={VIPER_BYTE_PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="play-cta-btn"
                >
                  <GooglePlayIcon />
                  <span>Get VIPER BYTE on Google Play</span>
                </a>

                <div className="juicy-badges">
                  <span className="juicy-badge-pill">
                    🔒 Signal Protocol E2EE
                  </span>
                  <span>• No phone number needed</span>
                </div>
              </div>

              <div className="juicy-right" aria-hidden="true">
                <div className="floating-chips">
                  <div className="float-chip red">
                    <span>🔒</span>
                    <div>
                      <strong>Panic Shake Armed</strong>
                      <span>Instant vault hide on shake</span>
                    </div>
                  </div>
                  <div className="float-chip green">
                    <span>🐍</span>
                    <div>
                      <strong>Secret D-Pad Combo</strong>
                      <span>Signal E2EE chat unlocked</span>
                    </div>
                  </div>
                  <div className="float-chip amber">
                    <span>🏆</span>
                    <div>
                      <strong>8 Arcade Modes Ready</strong>
                      <span>Classic, Maze, Portal &amp; Bomb Miner</span>
                    </div>
                  </div>
                </div>

                <div className="collage-phones">
                  <div className="collage-shot">
                    <img src="/images/screen4.jpeg" alt="" />
                  </div>
                  <div className="collage-shot">
                    <img src="/images/screen8.jpeg" alt="" />
                  </div>
                  <div className="collage-shot">
                    <img src="/images/screen6.jpeg" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-block">
          <div className="container">
            <div className="section-header">
              <h2>
                Why <em>M.A.D.S.</em> builds differently
              </h2>
              <p>
                Simple, clean, gradient-framed software designed to feel good on
                day one and day thousand.
              </p>
            </div>

            <div className="gradient-boxes-grid">
              {pillars.map((item) => (
                <div
                  key={item.num}
                  className={`glass-box grad-feature-box ${item.tint}`}
                >
                  <span className="grad-icon">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-block">
          <div className="container">
            <div className="glass-box cta-box">
              <div>
                <h2>Want early access or a BANIJYIQ walkthrough?</h2>
                <p>
                  Get in touch with the M.A.D.S. India team for BANIJYIQ or
                  VIPER BYTE inquiries.
                </p>
              </div>
              <a
                href="mailto:madsindia.official@gmail.com"
                className="btn btn-juicy"
              >
                madsindia.official@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a href="#top" className="mads-logo-pill" aria-label="MADS India">
            <img
              src="/images/mads-logo.png"
              alt="M.A.D.S. India"
              width={110}
              height={30}
            />
          </a>
          <div className="footer-links">
            <a href="#banijyiq">BANIJYIQ</a>
            <a href="#viper-byte">VIPER BYTE</a>
            <a
              href={VIPER_BYTE_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Play
            </a>
          </div>
          <span>© 2026 M.A.D.S. India. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
