import ArtboardFrame from "./ArtboardFrame";

const groups = [
  {
    title: "Design tools",
    color: "#6C4CFF",
    items: ["Figma Designer", "Canva", "Photoshop"],
  },
  {
    title: "Programs",
    color: "#FF6B57",
    items: ["HTML", "CSS", "Python (basics)"],
  },
  {
    title: "Soft skills",
    color: "#12B88A",
    items: ["Communication", "Time management", "Creativity", "Collaboration"],
  },
];

export default function Skills() {
  return (
    <ArtboardFrame id="skills" index="04" name="Frame / Component library" dims="1120 × 380">
      <div className="section-head">
        <h2 className="section-title">Skills</h2>
        <span className="section-index">/ the component library</span>
      </div>

      <div className="skills-groups">
        {groups.map((g) => (
          <div className="skill-group" key={g.title}>
            <div className="skill-group-title">
              <span>{g.title}</span>
              <span style={{ color: g.color }}>●</span>
            </div>
            <div className="swatch-row">
              {g.items.map((item) => (
                <div className="swatch" key={item}>
                  <span className="sw-dot" style={{ background: g.color }} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ArtboardFrame>
  );
}
