export default function Hero() {
  return (
    <header id="top" className="section hero">
      <div className="eyebrow">Frame 01 · Cover</div>
      <h1 className="hero-name">Subramani</h1>
      <p className="hero-role">
        UI/UX Designer <span className="highlight">·</span> Frontend Developer in training
      </p>
      <p className="hero-lede">
        Third-year B.Tech IT student at DMI Engineering College, learning to turn rough
        ideas into interfaces people can actually use. I sketch in Figma, polish in
        Canva, and ship the front end in HTML and CSS.
      </p>

      <div className="hero-meta">
        <span className="chip">📍 Thindivanam, Villupuram</span>
        <span className="chip">🎓 B.Tech IT · 3rd Year</span>
        <span className="chip">🟢 Open to internships</span>
      </div>

      <div className="hero-cta">
        <a className="btn-primary" href="#contact">
          Get in touch →
        </a>
        <a className="btn-ghost" href="#work">
          View project
        </a>
      </div>

      <div className="hero-frame">
        <div className="layer">
          <span className="layer-swatch" style={{ background: "#6C4CFF" }} />
          Layer: Figma
        </div>
        <div className="layer">
          <span className="layer-swatch" style={{ background: "#FF6B57" }} />
          Layer: Canva
        </div>
        <div className="layer">
          <span className="layer-swatch" style={{ background: "#12B88A" }} />
          Layer: HTML/CSS
        </div>
        <div className="layer">x: 0 · y: 0 · zoom: 100%</div>
      </div>
    </header>
  );
}
