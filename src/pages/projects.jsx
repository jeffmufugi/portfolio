import Footer from "../components/footer.jsx";
import Option from "../components/option.jsx";
import { CAREER_COMPASS_URL, STREAM_COUNT_URL } from "../links.js";

export default function Projects() {
  return (
    <div className="projects-page">
      <h1 className="projects-title">projects.</h1>
      <section className="text-options">
        <Option
          title="music enthusiast."
          detail="total Spotify streams for any album or artist"
          href={STREAM_COUNT_URL}
        />
        <Option
          title="career compass."
          detail="course discovery for students, with an AI career chatbot"
          href={CAREER_COMPASS_URL}
        />
      </section>
      <Footer />
    </div>
  );
}
