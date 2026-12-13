import { MadsLogo } from "@/components/MadsLogo";

const apps = [
  {
    id: "banijyiq",
    num: "01",
    name: "BANIJYIQ",
    tag: "Billing & Stock Inventory",
    description:
      "Billing software and stock inventory management built for clarity and speed. Generate GST-ready invoices, track live SKU levels, and stay ahead of restocks.",
    image: "/images/banijyiq-demo.jpg",
    imageAlt: "BANIJYIQ billing software and stock inventory demo preview",
    previewLabel: "banijyiq · demo preview",
    accent: "lime" as const,
    status: "Web & Desktop · Demo Screenshot",
    features: [
      { title: "Instant GST Billing", detail: "Clean invoices in seconds" },
      { title: "Live Stock Ledger", detail: "Real-time SKU & batch sync" },
      { title: "Low-Stock Alerts", detail: "Smart reorder thresholds" },
      { title: "Revenue Insights", detail: "Daily & monthly sales pulse" },
    ],
  },
  {
    id: "viper-byte",
    num: "02",
    name: "VIPER BYTE",
    tag: "Snake Game & Live Chat",
    description:
      "Retro-modern neon snake arcade gameplay fused with real-time chat. Chase high scores, talk in live rooms, and challenge friends in one fast app.",
    image: "/images/viper-byte-demo.jpg",
    imageAlt: "VIPER BYTE neon snake game and real-time chat demo preview",
    previewLabel: "viper byte · demo preview",
    accent: "cyan" as const,
    status: "Arcade + Social · Demo Screenshot",
    features: [
      { title: "Neon Snake Engine", detail: "Crisp, responsive arcade play" },
      { title: "Arena Live Chat", detail: "Real-time room messaging" },
      { title: "Score Battles", detail: "Beat records & flex runs" },
      { title: "Dark-First Speed", detail: "Zero clutter, instant launch" },
    ],
  },
];

const pillars = [
  {
    num: "01",
    title: "Mother Brand Focus",
    detail:
      "MADS unites business utility and arcade play under one engineering standard.",
    tint: "",
  },
  {
    num: "02",
    title: "Built Without Bloat",
    detail:
      "Every screen is tuned for fast daily use — clear billing for teams, instant play for gamers.",
    tint: "tint-cyan",
  },
  {
    num: "03",
    title: "Crafted in India",
    detail:
      "Designed from India with real-world GST workflows and responsive real-time experiences.",
    tint: "tint-warm",
  },
];

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="header-bar">
          <a href="#top" aria-label="MADS Home">
            <MadsLogo size={32} />
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#products" className="nav-cta">
            Explore Apps
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container">
            <div className="hero-pill">
              <span className="pill-dot" />
              <span>MADS · INDIA — ONE HOUSE, TWO APPS</span>
            </div>

            <h1>
              Software built with
              <br />
              <em>fresh</em> precision.
            </h1>

            <p className="hero-desc">
              MADS is the parent brand powering everyday commerce through{" "}
              <strong>BANIJYIQ</strong> and real-time arcade play through{" "}
              <strong>VIPER BYTE</strong>.
            </p>

            <div className="hero-actions">
              <a href="#banijyiq" className="btn btn-juicy">
                Explore BANIJYIQ
              </a>
              <a href="#viper-byte" className="btn btn-glass">
                Meet VIPER BYTE
              </a>
            </div>

            <div className="bento-strip">
              <div className="glass-box bento-card tint-warm">
                <span className="bento-kicker">MOTHER BRAND</span>
                <h2>MADS Studio</h2>
                <p>
                  One independent product house building sharp utility and social
                  apps.
                </p>
              </div>

              <a href="#banijyiq" className="glass-box bento-card">
                <span className="bento-kicker">01 · COMMERCE</span>
                <h2>BANIJYIQ</h2>
                <p>
                  Billing software and stock inventory management made
                  effortless.
                </p>
              </a>

              <a href="#viper-byte" className="glass-box bento-card tint-cyan">
                <span className="bento-kicker">02 · ARCADE &amp; CHAT</span>
                <h2>VIPER BYTE</h2>
                <p>
                  Classic neon snake action combined with real-time group chat.
                </p>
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
                Explore the products running under MADS — replace the demo
                previews anytime with your live app screenshots.
              </p>
            </div>

            <div className="apps-stack">
              {apps.map((app) => {
                const isAlt = app.accent === "cyan";

                const copyBlock = (
                  <div className="app-copy">
                    <span className={`app-badge ${isAlt ? "cyan" : ""}`}>
                      {app.num} · {app.tag}
                    </span>
                    <h3>{app.name}</h3>
                    <p>{app.description}</p>

                    <div className="gradient-mini-grid">
                      {app.features.map((feat) => (
                        <div key={feat.title} className="gradient-mini-box">
                          <strong>{feat.title}</strong>
                          <span>{feat.detail}</span>
                        </div>
                      ))}
                    </div>

                    <span className="app-status">{app.status}</span>
                  </div>
                );

                const previewBlock = (
                  <div className="preview-frame">
                    <div className="frame-bar">
                      <div className="frame-dots">
                        <i />
                        <i />
                        <i />
                      </div>
                      <span>{app.previewLabel}</span>
                    </div>
                    <div className="frame-img-wrap">
                      <img
                        src={app.image}
                        alt={app.imageAlt}
                        width={1200}
                        height={750}
                      />
                    </div>
                  </div>
                );

                return (
                  <article
                    key={app.id}
                    id={app.id}
                    className={`glass-box app-panel ${
                      isAlt ? "alt tint-cyan" : ""
                    }`}
                  >
                    {isAlt ? (
                      <>
                        {previewBlock}
                        {copyBlock}
                      </>
                    ) : (
                      <>
                        {copyBlock}
                        {previewBlock}
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="section-block">
          <div className="container">
            <div className="section-header">
              <h2>
                Why <em>MADS</em> builds differently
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
                <h2>Want early access or a live demo?</h2>
                <p>
                  Get in touch with the MADS team for BANIJYIQ or VIPER BYTE.
                </p>
              </div>
              <a href="mailto:hello@madsindia.store" className="btn btn-juicy">
                hello@madsindia.store
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <MadsLogo size={26} />
          <span>© 2026 MADS. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
