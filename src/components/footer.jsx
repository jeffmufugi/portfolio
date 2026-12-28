import { EMAIL_URL } from "../links.js";

export default function Footer() {
  return (
    <footer className="footer">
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
      <a href={EMAIL_URL} className="contact-me">
        contact me.
      </a>
      <h1 className="full-name">Jeff Mufugi</h1>
    </footer>
  );
}
