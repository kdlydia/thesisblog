const projects = [
  { title: "Wandering the Piano",                     category: "Sound Installation · Multichannel Spatial",    year: "2023", href: "/about#wandering-piano"         },
  { title: "Wandering the Sounds of Languages",       category: "Interactive Installation · Research Concert",  year: "2025", href: "/about#sounds-of-languages"     },
  { title: "Game of Life :: Zungentanz",              category: "Fixed Media · Wave Field Synthesis (192ch)",   year: "2025", href: "/about#zungentanz"              },
  { title: "Game of Life :: Quicksend",               category: "Live Coding · Wave Field Synthesis (192ch)",   year: "2023", href: "/about#quicksend"              },
  { title: "01001100.mov",                            category: "Extended-range violin + Dance",                year: "2022", href: "/about#01001100"               },
  { title: "Unerhört Underground",                    category: "Cellular Automata · Butoh Dance",              year: "2025", href: "/about#unerhort-underground"    },
  { title: "Doom Scrolling",                          category: "AI-driven Performance · Instagram sampling",   year: "2023", href: "/about#doom-scrolling"          },
  { title: "Mother Tongues",                          category: "Generative Visualization · Language Extinction", year: "2023", href: "/about#mother-tongues"       },
  { title: "Berlin Errorists",                        category: "Electroacoustic Improvisation Collective",     year: "2022", href: "/about#berlin-errorists"        },
  { title: "Contour & Feature Tracker",               category: "Real-time Computer Vision · C++ / OpenCV",    year: "2024+", href: "/about#contour-tracker"        },
  { title: "Dynamic Stochastic Synthesis",            category: "Algorithmic Composition Engine · C++",        year: "2022", href: "/about#dynamic-stochastic"      },
  { title: "Patterns for C++",                        category: "Threaded Pattern Synthesis Library",           year: "2024", href: "/about#patterns-cpp"            },
  { title: "Stochastic Tendencies",                   category: "Analogue Studio Composition",                  year: "2021", href: "/about#stochastic-tendencies"   },
  { title: "Realtime Processing Showcase",            category: "24ch Audiovisual Improvisation",               year: "2023", href: "/about#realtime-processing"     },
  { title: "Categorical Perception of Microtonality", category: "Research Paper · Psychoacoustics",             year: "2018", href: "/about#microtonality"           },
  { title: "Outflux",                                 category: "Live Trio · FFT Cross Synthesis + Violin",    year: "2019", href: "/about#outflux"                 },
  { title: "Deutsche Oper – Common Sound",            category: "Micro-festival Curation · Residency",         year: "2019", href: "/about#deutsche-oper"           },
  { title: "Working with Analog Synth",               category: "Eurorack + Violin Improvisation",             year: "2019", href: "/about#analog-synth"            },
  { title: "History Sampling Using Shaders",          category: "GPU Shader Image Sampler · GLSL",             year: "2024", href: "/about#history-sampling"        },
  { title: "Sound & Space Workshop",                  category: "Workshop Series · Spatial Audio",             year: "2025", href: "/about#sound-space-workshop"    },
  { title: "Trxxxter – Harmonica Concerto",           category: "DJ Set · Live Radio Broadcast",              year: "2025", href: "/about#trxxxter"                 },
  { title: "Tracking Collection",                     category: "Gesture Tracking · C++ / Kinect",            year: "2023", href: "/about#tracking-collection"      },
  { title: "Unerhört",                                category: "4-channel Live · Dance Collaboration",        year: "2026", href: "/about#unerhort"                 },
];

export default function WorkPage() {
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
              <li className="page-collection active-link"><a href="/work">Work</a></li>
              <li className="blog-collection"><a href="/blog">Blog</a></li>
              <li className="page-collection"><a href="/">About</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="page-divider" />

      <section id="work-section">
        <div className="work-grid">
          {projects.map((p) => (
            <a key={p.title} href={p.href} className="work-item">
              <div className="work-item-inner">
                <div className="work-item-overlay">
                  <div className="work-item-text">
                    <span className="work-item-title">{p.title}</span>
                    <span className="work-item-category">{p.category}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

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
