const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Toolbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="toolbar-wrap">
      <nav className="toolbar" aria-label="Section navigation">
        <button onClick={() => scrollTo("top")} aria-label="Home">
          <span className="dot" aria-hidden="true" />
          S.fig
        </button>
        {links.map((l) => (
          <button key={l.id} onClick={() => scrollTo(l.id)}>
            {l.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
