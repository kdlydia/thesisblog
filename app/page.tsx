export default function LandingPage() {
  return (
    <div id="canvas">

      <header id="header">
        <div id="logo">
          <h1 className="logo">
            <a href="/"><span className="logo-text">LYDIA</span></a>
          </h1>
        </div>
        <div id="topNav">
          <nav className="main-nav">
            <ul>
              <li className="page-collection"><a href="/work">Work</a></li>
              <li className="blog-collection"><a href="/blog">Blog</a></li>
              <li className="page-collection active-link"><a href="/">About</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="page-divider" />

      <div className="about-content">

        <div className="about-top">
          <div className="about-photo-placeholder" />

          <p className="about-name">Lydia Krifka-Dobes</p>

          <div className="about-bio">
            <p>
              Lydia Krifka-Dobes is a researcher, sound artist and computer musician who actively
              investigates the alternative creativity of computational intelligence in sound. Through
              autonomous musical systems that interact and improvise with human collaborators in
              multichannel contexts, she explores how human and machine perceptions diverge, shaping
              distinct artistic interpretations and decisions.
            </p>
            <p>
              Her ongoing research is taking place in Sound &amp; Music Computation at Music Technology
              Group Barcelona where she works on Systems &amp; Multimedia architecture with C++ /
              Vulkan / DSP / Concurrency.
            </p>
            <p>
              Her current artistic interests are centered around computer music and noise — through
              algorithmic composition, live coding, and sound installation, exploring musicality in
              noise within the concepts of music, information, and systems.
            </p>
          </div>

          <div className="about-links">
            <a href="/work">View Work</a>
            <a href="/blog">Visit Blog</a>
            <a href="https://soundcloud.com/" target="_blank" rel="noreferrer">Soundcloud</a>
            <a href="https://bandcamp.com/" target="_blank" rel="noreferrer">Bandcamp</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="mailto:lydia@example.com">Mail</a>
          </div>
        </div>

      </div>

      <div className="page-divider" />

      <footer id="footer">
        <nav className="sqs-svg-icon--list">
          <a href="mailto:lydia@example.com" className="sqs-svg-icon--wrapper">Email</a>
          <a href="https://soundcloud.com/" className="sqs-svg-icon--wrapper">Soundcloud</a>
          <a href="https://www.instagram.com/" className="sqs-svg-icon--wrapper">Instagram</a>
          <a href="https://github.com/" className="sqs-svg-icon--wrapper">GitHub</a>
        </nav>
      </footer>

    </div>
  );
}
