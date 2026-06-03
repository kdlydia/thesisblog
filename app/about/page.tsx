export default function AboutPage() {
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
              <li className="page-collection active-link"><a href="/about">About</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="page-divider" />

      <div className="about-content">

        {/* ── Bio + photo ───────────────────────────── */}
        <div className="about-top">
          <div className="about-photo-placeholder" />

          <div className="about-bio-block">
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
                Group Barcelona where she works on Systems &amp; Multimedia architecture with C++ / Vulkan /
                DSP / Concurrency.
              </p>
              <p>
                Her current artistic interests are centered around computer music and noise — through
                algorithmic composition, live coding, and sound installation, exploring musicality in noise
                within the concepts of music, information, and systems.
              </p>
            </div>
            <div className="about-links">
              <a href="/blog">Visit Blog</a>
              <a href="https://soundcloud.com/" target="_blank" rel="noreferrer">Soundcloud</a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
              <a href="mailto:lydia@example.com">Mail</a>
            </div>
          </div>
        </div>

        {/* ── Sections grid ─────────────────────────── */}
        <div className="about-sections">

          {/* Education */}
          <div className="about-section">
            <h2 className="about-section-title">Education</h2>

            <div className="about-entry">
              <p className="about-entry-place">Universitat Pompeu Fabra (UPF)</p>
              <p className="about-entry-role">M.Eng. Sound and Music Computing</p>
              <p className="about-entry-date">Barcelona, Spain · 2025–2026</p>
              <div className="about-entry-body">
                <p>Music Technology Group with Prof. Xavier Serra</p>
                <ul>
                  <li>Music Generation with Neural Networks</li>
                  <li>Machine Learning for Audio</li>
                  <li>Music Information Retrieval</li>
                </ul>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Institute of Sonology</p>
              <p className="about-entry-role">B.Mus., Sonology (Computer Music)</p>
              <p className="about-entry-date">The Hague, Netherlands · 2020–2025</p>
              <div className="about-entry-body">
                <ul>
                  <li>Signal Processing — Analysis &amp; Resynthesis, Physical Modeling, Convolution</li>
                  <li>Musical Controllers — Analog electronics, controller &amp; interface design</li>
                  <li>Sound and Space — WaveField Synthesis, cultural and philosophical theories of space</li>
                </ul>
                <p>
                  Research: Interdisciplinary contextualization of electronic music; developing C++ libraries
                  for gesture tracking and synthesis algorithms.
                </p>
                <p>Bachelor&apos;s Thesis: <em>Wandering the Sounds of Languages</em> (2025)</p>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Conservatory Olomouc</p>
              <p className="about-entry-role">B.A. Music and Sound</p>
              <p className="about-entry-date">Olomouc, Czechia · 2014–2017</p>
              <div className="about-entry-body">
                <p>
                  Sound Spatialization Research (thesis), Sound Engineering, Studio techniques, Mixing &amp;
                  Mastering, Composition for moving image, Gregorian Chant, Violin performance.
                </p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="about-section">
            <h2 className="about-section-title">Experience</h2>

            <div className="about-entry">
              <p className="about-entry-place">La Biennale di Venezia Musica</p>
              <p className="about-entry-role">Selected Artist — Wandering the Piano</p>
              <p className="about-entry-date">Venice, Italy · 2023</p>
              <div className="about-entry-body">
                <ul>
                  <li>16-channel ambisonic installation</li>
                  <li>64 infrared sensors and K-means clustering of 10,000 piano samples</li>
                  <li>Premiered under curator Lucia Ronchetti</li>
                  <li>Supervision: Miller Puckette, Gerfried Stocker (Ars Electronica)</li>
                </ul>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Leibniz-Centre General Linguistics</p>
              <p className="about-entry-role">Research Intern with Prof. Dr. Marzena Żygis</p>
              <p className="about-entry-date">Berlin, Germany · 2023–2025</p>
              <div className="about-entry-body">
                <ul>
                  <li>Contributed to ATTIT project on attitudes toward foreign language accents</li>
                  <li>Analyzed whispered speech acoustics and facial expressions using spectral analysis</li>
                  <li>Developed multi-threaded real-time processing pipeline using C++ and OpenCV</li>
                </ul>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Vertigo Games</p>
              <p className="about-entry-role">Audio Intern</p>
              <p className="about-entry-date">Rotterdam, Netherlands · 2024</p>
              <div className="about-entry-body">
                <ul>
                  <li>VR, collision SFX, locomotion SFX</li>
                  <li>Audio implementation using Unreal Engine</li>
                </ul>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Max Planck Institute for Human Development</p>
              <p className="about-entry-role">Research Assistant with Prof. Dr. Gerd Gigerenzer</p>
              <p className="about-entry-date">Berlin, Germany · 2018</p>
              <div className="about-entry-body">
                <ul>
                  <li>Built sonification and data visualization pipelines for risk education</li>
                  <li>Developed statistical analysis tools using openFrameworks</li>
                </ul>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Ableton</p>
              <p className="about-entry-role">Marketing Intern</p>
              <p className="about-entry-date">Berlin, Germany · 2018</p>
              <div className="about-entry-body">
                <ul>
                  <li>Created interactive audiovisual media content for marketing team</li>
                  <li>Used Blender and layering of microsounds from recording sessions with DJs</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Teaching */}
          <div className="about-section">
            <h2 className="about-section-title">Teaching &amp; Workshops</h2>

            <div className="about-entry">
              <p className="about-entry-place">Curiosity Club</p>
              <p className="about-entry-role">Sound &amp; Space Workshop Series</p>
              <p className="about-entry-date">Barcelona, Spain · 2025</p>
              <div className="about-entry-body">
                <p>
                  Intensive spatial audio training including acousmatrix, soundspace theory, microphone
                  techniques, analog synthesizers, extended range violin, electroacoustic ensembles.
                </p>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Jugend Hackt</p>
              <p className="about-entry-role">Youth Technology Mentor</p>
              <p className="about-entry-date">Berlin, Germany · 2018–present</p>
              <div className="about-entry-body">
                <ul>
                  <li>Mentoring young technologists (ages 12–18) in creative coding, electronics, sound design</li>
                  <li>Organized first underground youth hackathon in Berlin — 365 signups, 80 mentorship submissions</li>
                  <li>Led Real-time Video AI/AR Workshop: monthly sessions on generative AI live streaming</li>
                </ul>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Deutsche Oper Berlin</p>
              <p className="about-entry-role">Workshop Supervisor, Common Sound Minifestival</p>
              <p className="about-entry-date">Berlin, Germany · 2019</p>
              <div className="about-entry-body">
                <p>
                  Micro-festival for 15+ young artists exploring transcultural performance and hybrid opera
                  forms. Parametric Point Cloud Modeling with LeapMotion for performance.
                </p>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">Private Teaching</p>
              <p className="about-entry-role">Music Educator</p>
              <p className="about-entry-date">2011–present</p>
              <div className="about-entry-body">
                <ul>
                  <li>Teaching improvisation to preschool and primary school students (2014–2017)</li>
                  <li>Private violin instruction (2011–present)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Awards */}
          <div className="about-section">
            <h2 className="about-section-title">Awards &amp; Scholarships</h2>

            <div className="award-item">
              <span>Audio Developer Conference Diversity Scholarship</span>
              <span className="award-year">2025</span>
            </div>
            <div className="award-item">
              <span>La Biennale di Venezia Musica, Selected Artist (youngest of the festival)</span>
              <span className="award-year">2023</span>
            </div>
            <div className="award-item">
              <span>Excellence Scholarship (€15,000), The Hague</span>
              <span className="award-year">2022</span>
            </div>
            <div className="award-item">
              <span>First Prize, German National Composition Competition</span>
              <span className="award-year">2021</span>
            </div>
            <div className="award-item">
              <span>First Prize, Bundeswettbewerb Jugend Komponiert</span>
              <span className="award-year">2021</span>
            </div>
            <div className="award-item">
              <span>Scholarship, School for Poetic Computation (CW&amp;T), NYC</span>
              <span className="award-year">2019</span>
            </div>
            <div className="award-item">
              <span>MIT Media Lab Hackathon Arts Participant, Cambridge MA</span>
              <span className="award-year">2019</span>
            </div>
            <div className="award-item">
              <span>First Prize, Jugend Hackt Hackathon, Berlin</span>
              <span className="award-year">2018</span>
            </div>
            <div className="award-item">
              <span>Regional Winner, Jugend forscht Research Competition, Berlin</span>
              <span className="award-year">2018</span>
            </div>
            <div className="award-item">
              <span>WWDC Scholarship Recipient, Cupertino CA</span>
              <span className="award-year">2016</span>
            </div>
          </div>

          {/* Publications */}
          <div className="about-section">
            <h2 className="about-section-title">Publications &amp; Presentations</h2>

            <div className="about-entry">
              <div className="about-entry-body">
                <ul>
                  <li>Real-time Multi-threaded Facial Movement Analysis for Phonetic Research (forthcoming)</li>
                  <li>Bachelor&apos;s Thesis: <em>Wandering the Sounds of Languages</em>, Institute of Sonology (2025)</li>
                  <li>Music History of Microtonality Vol. 1, Self-published (2022)</li>
                  <li>Editorial contribution and proofreading, MusikTexte (2021)</li>
                  <li>Audio Mosaicing &amp; Nonstandard Synthesis Tools Presentation, Petersburg Art Space (2025)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Volunteer */}
          <div className="about-section">
            <h2 className="about-section-title">Volunteer Work</h2>

            <div className="about-entry">
              <p className="about-entry-place">Conference on the Future of Europe</p>
              <p className="about-entry-role">Citizen Panelist</p>
              <p className="about-entry-date">Strasbourg, Florence, Brussels · 2021–2022</p>
              <div className="about-entry-body">
                <p>
                  Participated in EU-wide debates on climate policy; successfully proposed law changes
                  including taxing negative externalities of agricultural activity (proposal 30.2).
                </p>
              </div>
            </div>

            <div className="about-entry">
              <p className="about-entry-place">World Servants</p>
              <p className="about-entry-role">Volunteer</p>
              <p className="about-entry-date">Malawi, Germany, Netherlands · 2017–2018</p>
              <div className="about-entry-body">
                <p>
                  Orchestrated benefit dinners and fundraising initiatives raising €150,000 collectively
                  for primary school infrastructure in Makonje, Malawi.
                </p>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="about-section about-section-full">
            <h2 className="about-section-title">Technical Skills</h2>
            <dl className="skills-list">
              <dt>Systems &amp; Programming</dt>
              <dd>C/C++20/23, Python, Linux (Arch/BSD), MacOS; Git, Docker</dd>
              <dt>Music Tech</dt>
              <dd>SuperCollider, Max/MSP, PureData, CSound; JUCE, Reaper, Ableton Live; Spatial Audio (IEM, WFSCollider); multichannel mixing, Praat, Ardour</dd>
              <dt>Graphics</dt>
              <dd>Vulkan, OpenGL, GLSL/WebGL, OpenCL, Intel TBB, OpenCV</dd>
              <dt>Machine Learning</dt>
              <dd>PyTorch, librosa, HuggingFace Transformers</dd>
              <dt>Hardware</dt>
              <dd>Arduino, OSC/MIDI; Kinect/LeapMotion; KiCad/PCB; Fusion360; 3D printing; CNC</dd>
              <dt>Languages</dt>
              <dd>German, English, Czech</dd>
            </dl>
          </div>

        </div>{/* end .about-sections */}

      </div>{/* end .about-content */}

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
