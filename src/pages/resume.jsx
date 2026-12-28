import Footer from "../components/footer.jsx";
import resumeImage from "../assets/images/resume.png";
import resumePdf from "../assets/docs/resume.pdf";

export default function Resume() {
  return (
    <div className="resume-page">
      <h1 className="projects-title">resume.</h1>
      <section className="resume-section">
        <div className="resume-container">
          <img src={resumeImage} alt="Jeff Mufugi's resume" className="resume-img" />
        </div>
        <a href={resumePdf} target="_blank" rel="noreferrer">
          preview.
        </a>
      </section>
      <Footer />
    </div>
  );
}
