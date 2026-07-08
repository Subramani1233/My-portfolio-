import ArtboardFrame from "./ArtboardFrame";

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <>
      <ArtboardFrame
        id="contact"
        index="06"
        name="Frame / Contact"
        dims="1120 × 300"
        className="contact-artboard"
      >
        <div className="eyebrow">Let's build something</div>
        <h2 className="contact-title">
          Have a project in mind, or an internship to offer? My inbox is open.
        </h2>

        <div className="contact-links">
          <a className="contact-link" href="mailto:karthik68626@gmail.com">
            ✉ karthik68626@gmail.com
          </a>
          <a className="contact-link" href="tel:+917539927971">
            ☎ +91 75399 27971
          </a>
        </div>
      </ArtboardFrame>

      <div className="footer-note">
        <span>Subramani © {year}</span>
        <span>Built in React + Vite, designed like an open canvas</span>
      </div>
    </>
  );
}
