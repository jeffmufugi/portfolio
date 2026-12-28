import "../css/home.css";
import video1 from "../assets/video/cc3.mp4";
import { EMAIL_URL } from "../links.js";

export default function Home() {
  return (
    <>
      <div className="homepage">
        <h1 className="first-name">Jeff</h1>
        <section className="para-video">
          <p className="paragraph-desc">
            QA engineer with a computer science background, testing SaaS
            platforms, mobile apps and in-vehicle software
          </p>
          <video
            src={video1}
            className="video-img"
            loop
            autoPlay
            playsInline
            muted
          />
        </section>

        <div className="action">
          <a href="/projects" className="action-a-btn">
            explore my work.
          </a>
          <a href={EMAIL_URL}>contact me.</a>
        </div>

        <footer className="home-page-footer">
          <nav className="nav-bar">
            <a href="/" className="nav-item">
              home
            </a>
            <a href="/projects" className="nav-item">
              projects
            </a>
            <a href="/awards" className="nav-item">
              awards
            </a>
            <a href="/resume" className="nav-item">
              resume
            </a>
          </nav>
          <h1 className="last-name">Mufugi</h1>
        </footer>
      </div>
    </>
  );
}
