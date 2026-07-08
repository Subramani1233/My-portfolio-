import ArtboardFrame from "./ArtboardFrame";

const Check = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path
      d="M2.5 8L6 11.5L12.5 4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function EducationAchievements() {
  return (
    <ArtboardFrame id="education" index="05" name="Frame / Education & achievements" dims="1120 × 320">
      <div className="section-head">
        <h2 className="section-title">Education & achievements</h2>
        <span className="section-index">/ the timeline</span>
      </div>

      <div className="two-col">
        <div className="info-card">
          <span className="badge">Education</span>
          <h3>B.Tech — Information Technology</h3>
          <p className="sub">DMI Engineering College · currently in 3rd year</p>
        </div>

        <div className="info-card">
          <span className="badge">Achievements</span>
          <h3>Hands-on & still building</h3>
          <div className="achieve-list">
            <div className="achieve-item">
              <Check />
              Actively participated in academic projects and learning activities
            </div>
            <div className="achieve-item">
              <Check />
              Shipped a full UI-to-frontend project (HRMS Hospital System)
            </div>
          </div>
        </div>
      </div>
    </ArtboardFrame>
  );
}
