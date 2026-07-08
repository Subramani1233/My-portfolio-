import { useEffect, useRef, useState } from "react";

export default function ArtboardFrame({ index, name, dims, className = "", children, id }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div id={id} className="section" ref={ref}>
      <div className={`artboard reveal ${visible ? "in" : ""} ${className}`}>
        <div className="artboard-label">
          <span className="idx">{index}</span>
          <span>{name}</span>
        </div>
        {children}
        <div className="dim-tag">{dims}</div>
      </div>
    </div>
  );
}
