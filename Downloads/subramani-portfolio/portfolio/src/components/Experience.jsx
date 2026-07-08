import ArtboardFrame from "./ArtboardFrame";

const layers = [
  { color: "#6C4CFF", text: "Designed the user interface in Figma" },
  { color: "#FF6B57", text: "Built the front end with HTML and CSS" },
  { color: "#12B88A", text: "Improved usability and navigation for users" },
  { color: "#F5B700", text: "Worked as part of a team to ship on time" },
];

export default function Experience() {
  return (
    <ArtboardFrame id="work" index="03" name="Frame / Work" dims="1120 × 520">
      <div className="section-head">
        <h2 className="section-title">Experience</h2>
        <span className="section-index">/ 01 project</span>
      </div>

      <div className="exp-card">
        <div className="exp-top">
          <div>
            <div className="exp-title">HRMS Hospital Project</div>
          </div>
          <span className="exp-tag">● Team project</span>
        </div>

        <p className="exp-desc">
          Developed a Human Resource Management System for hospital use, focused on a
          user-friendly interface and core functionality. Building it end-to-end
          taught me how real-world applications come together, from UI design
          principles to the frontend that delivers them.
        </p>

        <div className="layer-list">
          {layers.map((l) => (
            <div className="layer-row" key={l.text}>
              <span className="icon" style={{ background: l.color }} />
              {l.text}
            </div>
          ))}
        </div>
      </div>
    </ArtboardFrame>
  );
}
