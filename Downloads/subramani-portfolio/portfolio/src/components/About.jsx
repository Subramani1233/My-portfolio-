import ArtboardFrame from "./ArtboardFrame";

export default function About() {
  return (
    <ArtboardFrame id="about" index="02" name="Frame / About" dims="1120 × 420">
      <div className="section-head">
        <h2 className="section-title">Profile summary</h2>
        <span className="section-index">/ who's behind the cursor</span>
      </div>

      <div className="about-grid">
        <p>
          I'm a passionate B.Tech IT student currently in my 3rd year (6th semester)
          at DMI Engineering College, with a growing focus on UI/UX design and
          frontend development. I enjoy creating user-friendly, visually appealing
          designs with tools like Figma and Canva, and I'm eager to keep learning new
          technologies while sharpening both my technical and creative skills.
        </p>

        <div>
          <div className="about-fact">
            <div className="k">Currently</div>
            <div className="v">B.Tech Information Technology, DMI Engineering College</div>
          </div>
          <div className="about-fact">
            <div className="k">Focus</div>
            <div className="v">UI/UX design & frontend development</div>
          </div>
          <div className="about-fact">
            <div className="k">Toolkit</div>
            <div className="v">Figma, Canva, Photoshop, HTML/CSS, Python basics</div>
          </div>
        </div>
      </div>
    </ArtboardFrame>
  );
}
