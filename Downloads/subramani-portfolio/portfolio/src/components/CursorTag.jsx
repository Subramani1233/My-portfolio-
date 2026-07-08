import { useEffect, useRef, useState } from "react";

export default function CursorTag() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const isTouch = useRef(false);

  useEffect(() => {
    isTouch.current = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch.current) return;

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (isTouch.current) return null;

  return (
    <div
      className="cursor-tag"
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        opacity: visible ? 1 : 0,
      }}
    >
      <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
        <path
          d="M1 1L1 17.5L5.5 13.8L8.3 20.5L11 19.3L8.2 12.7L14 12.5L1 1Z"
          fill="#6C4CFF"
          stroke="white"
          strokeWidth="1"
        />
      </svg>
      <span className="tag-label">Subramani</span>
    </div>
  );
}
