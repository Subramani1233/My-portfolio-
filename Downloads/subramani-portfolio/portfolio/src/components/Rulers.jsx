function buildTicks(length, gap) {
  const ticks = [];
  for (let pos = 0; pos <= length; pos += gap) {
    ticks.push(pos);
  }
  return ticks;
}

export default function Rulers() {
  const w = typeof window !== "undefined" ? window.innerWidth : 1440;
  const h = typeof window !== "undefined" ? window.innerHeight : 900;
  const hTicks = buildTicks(w, 10);
  const vTicks = buildTicks(h, 10);

  return (
    <>
      <div className="corner-swatch" aria-hidden="true" />
      <div className="ruler-top" aria-hidden="true">
        {hTicks.map((pos) => (
          <div
            key={pos}
            className={`tick-h ${pos % 100 === 0 ? "major" : "minor"}`}
            style={{ left: pos }}
          >
            {pos % 100 === 0 && (
              <span className="tick-label" style={{ bottom: -1 }}>
                {pos}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="ruler-left" aria-hidden="true">
        {vTicks.map((pos) => (
          <div
            key={pos}
            className={`tick-v ${pos % 100 === 0 ? "major" : "minor"}`}
            style={{ top: pos }}
          />
        ))}
      </div>
    </>
  );
}
