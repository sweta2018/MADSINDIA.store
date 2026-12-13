import { MadsLogo } from "@/components/MadsLogo";

const apps = [
  {
    id: "banijyiq",
    num: "01",
    name: "BANIJYIQ",
    tag: "Business Suite · Billing & Stock",
    description:
      "Fast billing software and stock inventory management built for modern retail and wholesale teams. Create clean invoices, track live SKU quantities, and stay ahead of restocks.",
    image: "/images/banijyiq-demo.jpg",
    imageAlt: "BANIJYIQ billing software and stock inventory demo preview",
    previewLabel: "banijyiq · demo preview",
    variant: "light" as const,
    status: "Web & Desktop · Demo Preview",
    features: [
      { title: "Instant Billing", detail: "GST-ready invoices in seconds" },
      { title: "Stock Ledger", detail: "Real-time SKU & batch tracking" },
      { title: "Low-Stock Alerts", detail: "Restock reminders before runout" },
      { title: "Sales Insights", detail: "Clear daily & monthly summaries" },
    ],
  },
  {
    id: "viper-byte",
    num: "02",
    name: "VIPER BYTE",
    tag: "Arcade & Social · Snake + Chat",
    description:
      "Classic retro-modern snake gameplay paired with real-time chat. Play solo or jump into live rooms to talk, compare high scores, and challenge friends without switching apps.",
    image: "/images/viper-byte-demo.jpg",
    imageAlt: "VIPER BYTE neon snake game and real-time chat demo preview",
    previewLabel: "viper byte · demo preview",
    variant: "dark" as const,
    status: "Arcade + Live Chat · Demo Preview",
    features: [
      { title: "Arcade Snake", detail: "Smooth, responsive grid controls" },
      { title: "Live Chat Rooms", detail: "Real-time messaging alongside play" },
      { title: "Score Challenges", detail: "Beat room records & share runs" },
      { title: "Lightweight UI", detail: "Fast dark-mode experience" },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" aria-label="MADS Home">
            <MadsLogo />
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <span className="nav-pill">2 Apps Under MADS</span>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                <span>MADS · INDIA — SOFTWARE STUDIO</span>
              </div>
              <h1>
                One house.
                <br />
                <span>Two distinct</span> worlds.
              </h1>
              <p className="hero-desc">
                MADS is the parent brand behind practical business software and
                fast social play — powering everyday commerce with{" "}
                <strong>BANIJYIQ</strong> and real-time arcade fun with{" "}
                <strong>VIPER BYTE</strong>.
              </p>
              <div className="hero-actions">
                <a href="#banijyiq" className="btn btn-primary">
                  Explore BANIJYIQ
                </a>
                <a href="#viper-byte" className="btn btn-secondary">
                  Meet VIPER BYTE
                </a>
              </div>
            </div>

            <div className="house-card" aria-label="MADS brand architecture">
              <div className="house-apex">
                <MadsLogo size={30} />
                <span className="house-badge">MOTHER BRAND</span>
              </div>

              <div className="house-branches">
                <a href="#banijyiq" className="branch-tile biz">
                  <span className="branch-num">01 / COMMERCE</span>
                  <h3>BANIJYIQ</h3>
                  <p>Billing software &amp; stock inventory management.</p>
                </a>

                <a href="#viper-byte" className="branch-tile play">
                  <span className="branch-num">02 / PLAY &amp; CHAT</span>
                  <h3>VIPER BYTE</h3>
                  <p>Retro snake game &amp; live chat app.</p>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="products-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span>OUR PRODUCTS</span>
                </div>
                <h2>Built under the MADS roof</h2>
              </div>
              <p>
                Two focused products — one designed for clarity in business
                operations, the other for quick play and conversation.
              </p>
            </div>

            <div className="apps-stack">
              {apps.map((app) => {
                const isDark = app.variant === "dark";
                const copyBlock = (
                  <div className="app-copy">
                    <span
                      className={`app-tag ${isDark ? "play" : "biz"}`}
                    >
                      {app.num} · {app.tag}
                    </span>
                    <h3>{app.name}</h3>
                    <p>{app.description}</p>

                    <div className="feature-grid">
                      {app.features.map((feat) => (
                        <div key={feat.title} className="feature-item">
                          <strong>{feat.title}</strong>
                          <span>{feat.detail}</span>
                        </div>
                      ))}
                    </div>

                    <div className="app-meta-row">
                      <span className="status-chip">{app.status}</span>
                    </div>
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
                    className={`app-panel ${isDark ? "dark" : ""}`}
                  >
                    {isDark ? (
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

        <section id="about" className="about-section">
          <div className="container about-grid">
            <div>
              <div className="eyebrow">
                <span>ABOUT MADS</span>
              </div>
              <h2>Crafted for utility. Built for play.</h2>
              <p>
                MADS brings focused engineering to both sides of digital life —
                helping shops and teams manage billing cleanly while giving
                players a fast, social corner to unwind.
              </p>
            </div>

            <div className="pillars">
              <div className="pillar">
                <span>01</span>
                <h3>Focused Apps</h3>
                <p>No bloat — each product does its core job cleanly.</p>
              </div>
              <div className="pillar">
                <span>02</span>
                <h3>Fast Experience</h3>
                <p>Snappy interfaces designed for daily, repeat use.</p>
              </div>
              <div className="pillar">
                <span>03</span>
                <h3>Made in India</h3>
                <p>Built from India for global shops, teams, and players.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-box">
              <div>
                <h2>Want early access or a product demo?</h2>
                <p>
                  Reach out to the MADS team for BANIJYIQ or VIPER BYTE
                  inquiries.
                </p>
              </div>
              <a
                href="mailto:hello@madsindia.store"
                className="btn btn-light"
              >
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
