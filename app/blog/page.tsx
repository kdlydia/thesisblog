const categories = [
  "SpeechPrint",
  "Physical Computing",
  "Machine Learning",
  "Math&Music",
  "Computer Music",
  "Sound In Space",
  "Mobile Lab",
  "The Code of Music",
  "Interactive Systems",
  "Composing in the Analogue Studio",
  "Writing & Documentation",
  "Thesis",
];

function PostFooter({ slug }: { slug: string }) {
  return (
    <footer>
      <div className="meta">
        <div className="first meta-row">
          <span className="categories">
            <span className="categories-title">In</span>{" "}
            <a href="#thesis" rel="tag">Thesis</a>
          </span>
        </div>
        <div className="second meta-row">
          <span className="sqs-simple-like">
            <span className="like-icon" />
            <span className="like-count" />
          </span>
          <span className="comments">
            <a href={`#${slug}`}>Comment</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function BlogPage() {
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
              <li className="blog-collection active-link"><a href="/blog">Blog</a></li>
              <li className="page-collection"><a href="/about">About</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="page-divider" />

      <section id="page" role="main">

        <div className="article-list hfeed">

          {/* ── 3/17 Tuesday – Day 2 ─────────────────────── */}
          <article className="hentry category-thesis" id="article-317-day2">
            <header>
              <h1 className="entry-title">
                <a href="#article-317-day2">3/17 Tuesday - Day 2</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2020-03-18">March 18, 2020</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p>
                Limiting screentime is extremely helpful to boost productivity. I was consumed so much both
                mentally and physically by social media, and finally I was able to get back to work again.
                I didn&apos;t make too much progress on thesis production but overall I got many things done
                and it felt good.
              </p>
              <p><strong>Thesis:</strong></p>
              <ul>
                <li>Revised thesis production schedule</li>
                <li>3 hours of PyQt tutorial</li>
                <li>1 hour tobi tutorial</li>
                <li>Setup praat, elan, pytobi, prosody pro, prozed, prosody box</li>
              </ul>
            </div>
            <PostFooter slug="article-317-day2" />
          </article>

          <div className="post-divider" />

          {/* ── 3/16 Monday – Day 1 working from home ───── */}
          <article className="hentry category-thesis" id="article-316-day1">
            <header>
              <h1 className="entry-title">
                <a href="#article-316-day1">3/16 Monday - Day 1 working from home</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2020-03-16">March 16, 2020</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p>
                I have been so distracted by social media and everything that&apos;s been going on in Iran.
                It&apos;s really stressing me out and I&apos;ve made zero progress. After a conversation with
                my father, I have decided to follow his path of documenting things in a notebook and work
                during this strange time to boost my productivity level and reflect my progress for thesis to
                keep myself focused.
              </p>
              <p><strong>Preparation:</strong></p>
              <ul>
                <li>Set screen time for FB and IG to 10 min a day</li>
              </ul>
              <p><strong>Thesis:</strong></p>
              <ul>
                <li>Came up with one system for the second form</li>
              </ul>
            </div>
            <PostFooter slug="article-316-day1" />
          </article>

          <div className="post-divider" />

          {/* ── Class 3 Midterm progress ─────────────────── */}
          <article className="hentry category-thesis" id="article-class3">
            <header>
              <h1 className="entry-title">
                <a href="#article-class3">Class 3 Midterm progress</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2020-03-10">March 10, 2020</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p>
                Since class 2, after I settled with my final thesis concept, I started doing more in-depth
                research that diverged to two parallel paths: a swiss army knife for linguists and a DAW that
                lets people encode a cadence of speech in multiple languages.
              </p>
            </div>
            <PostFooter slug="article-class3" />
          </article>

          <div className="post-divider" />

          {/* ── Class 2 Pivoting and Prototyping ─────────── */}
          <article className="hentry category-thesis" id="article-class2">
            <header>
              <h1 className="entry-title">
                <a href="#article-class2">Class 2 Pivoting and Prototyping</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2020-02-24">February 24, 2020</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p>
                Since the first day the engineering department agreed I could complete the thesis in one year,
                I have been researching the structures and forms of speech visualization and annotation.
              </p>
              <p>
                I see a lot of potential in these new algorithmic forms in speech and in visualization of
                speech, and would love to create some of the speech in 3D as a sculptural piece, and using AR
                to detect captions and animate the process of prosody while a user speaks. I started out by
                taking an existing composition — Globalalia by Trevor Wishart — to get ideas.
              </p>
            </div>
            <PostFooter slug="article-class2" />
          </article>

          <div className="post-divider" />

          {/* ── Class 1 My rubric ────────────────────────── */}
          <article className="hentry category-thesis" id="article-class1-rubric">
            <header>
              <h1 className="entry-title">
                <a href="#article-class1-rubric">Class 1 My rubric</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2020-01-30">January 30, 2020</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p><strong>Rubric draft 1</strong></p>
              <p><strong>Things I want:</strong></p>
              <ul>
                <li>To have museums, galleries, and educational institutions sponsor my app and bring it to a wider audience</li>
              </ul>
              <p><strong>Things I don&apos;t want:</strong></p>
              <ul>
                <li>Participants placing sounds arbitrarily</li>
                <li>Participants disregarding what others are doing, ruining the group experience</li>
              </ul>
              <p><strong>Things I&apos;m okay with:</strong></p>
              <ul>
                <li>Participants having fun with this activity</li>
                <li>Kids using the app</li>
              </ul>
              <p><strong>KPI — key performance indicators:</strong></p>
              <ul>
                <li>People&apos;s awareness of the speech and spoken sounds they live in/with, including their own voice</li>
                <li>People using the app in social settings: friends gathering, team building, ice-breaking, family bonding</li>
                <li>People returning to the app after the first experience</li>
                <li>Number of sponsors willing to support the app</li>
                <li>Number of downloads on GitHub</li>
                <li>Use of app in linguistic and phonetics education settings</li>
              </ul>
            </div>
            <PostFooter slug="article-class1-rubric" />
          </article>

          <div className="post-divider" />

          {/* ── Thesis part II Day 1 presentation ───────── */}
          <article className="hentry category-thesis" id="article-thesis-ii-day1">
            <header>
              <h1 className="entry-title">
                <a href="#article-thesis-ii-day1">Thesis part II Day 1 presentation</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2020-01-30">January 30, 2020</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <h2>CONCEPT</h2>
              <p>An interactive sonic language modification app.</p>

              <h2>RESEARCH — WHY</h2>
              <p>Advancement in spatial audio and multiplayer capabilities in AR/VR is exciting.</p>

              <h2>5-3-3</h2>
              <p><strong>a. 5 Questions to investigate with the thesis project</strong></p>
              <p>
                <strong>b. 3 Possible venues for the work to be shown</strong> — looking at artists or
                creators who show work in these venues:
              </p>
              <ul>
                <li><a href="https://www.apple.com/education/docs/app-showcase-guide.pdf">Apple&apos;s App Showcase</a></li>
                <li><a href="https://www.sxsw.com/conference/xr/">SXSW XR</a></li>
                <li>Public space</li>
              </ul>
              <p>
                <strong>c. 3 Types of experts to speak to about the thesis</strong>
              </p>
              <ul>
                <li>Different types of linguists</li>
                <li>Actors and scriptwriters</li>
                <li>Logopedics, speech pathologists and therapists</li>
                <li>Sound engineers and musicians — professors at ITP</li>
                <li>UI/UX, graphic designers</li>
              </ul>
              <p>
                A model, in the style of a &ldquo;Cornell Box,&rdquo; pointing to the emotional impact of
                the thesis — a representation of intended impact, not technical procedure.
              </p>
              <p>
                <strong>Scenario/Storyboard:</strong> A storyboard walking through the user experience.
                User opens installer and...
              </p>
              <p>
                <strong>Persona:</strong> Who is the target user? A thorough character profile.
              </p>
            </div>
            <PostFooter slug="article-thesis-ii-day1" />
          </article>

          <div className="post-divider" />

          {/* ── Week 4 what am I going to make? ─────────── */}
          <article className="hentry category-thesis" id="article-week4">
            <header>
              <h1 className="entry-title">
                <a href="#article-week4">Week 4 what am I going to make?</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2019-11-25">November 25, 2019</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p>
                What might it look like to join the conversation? What form could my contribution take?
              </p>
              <p>
                Imagine the project in as many ways as possible. Complete all of the following:
              </p>
            </div>
            <PostFooter slug="article-week4" />
          </article>

          <div className="post-divider" />

          {/* ── Week 3 Deepening and Narrowing ───────────── */}
          <article className="hentry category-thesis" id="article-week3">
            <header>
              <h1 className="entry-title">
                <a href="#article-week3">Week 3 Deepening and Narrowing</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2019-11-25">November 25, 2019</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p>
                Write/make notes about what you&apos;ve learned. How do your sources relate to each other?
                New avenues to explore. Keep observations, ideas and names that pop up in your research diary.
              </p>
              <p>
                Make a (physical, analog) chart with the questions you have and answers so far and bring it
                to class. Colleagues will make suggestions.
              </p>
              <p>Critical questions to answer on the blog:</p>
              <ul>
                <li>What else is out there like it?</li>
                <li>How is yours different?</li>
                <li>How does it improve what exists?</li>
                <li>What audience is it for?</li>
                <li>What is the world, context, and market that your project lives in?</li>
                <li>In your initial research, have you found something you didn&apos;t expect? Is it an interesting path to follow?</li>
                <li>What do you need to know about the content?</li>
                <li>What do you need from a tech standpoint?</li>
                <li>If it&apos;s too much for the time — are there any discrete parts you could accomplish?</li>
              </ul>
              <p>
                After doing a first round of research on my concept, I found that my projects revolve around
                a common theme: Language. Figuring out this theme is a breakthrough — it allows me to narrow
                down my original concept for the masters thesis.
              </p>
              <p>Therefore, as my research progressed,</p>
              <p>There are also countless projects using machine learning models</p>
              <p>I found an inspiring piece</p>
            </div>
            <PostFooter slug="article-week3" />
          </article>

          <div className="post-divider" />

          {/* ── Week 2 Research Diary ─────────────────────── */}
          <article className="hentry category-thesis" id="article-week2">
            <header>
              <h1 className="entry-title">
                <a href="#article-week2">
                  Week 2 Research Diary — Exploding, Exploring, Conceptual Brainstorming
                </a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2019-11-12">November 12, 2019</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p>
                Take your idea/concept and do research to find out where it fits in the world of research
                and develop a concept map. Look at your area — what are the terms used, who are the people,
                where do you find their work, what looks interesting. Record all observations in the Research
                Diary. Gathering as much as possible...
              </p>
              <p><strong>Database:</strong></p>
              <ul>
                <li>x</li>
                <li>x</li>
                <li>X</li>
              </ul>
              <p><strong>What I Searched:</strong></p>
              <p>x AND x AND x</p>
              <p><strong>Potentially good books/articles/websites found + notes, reflections, terms:</strong></p>
            </div>
            <PostFooter slug="article-week2" />
          </article>

          <div className="post-divider" />

          {/* ── Week 1 What's my topic? ───────────────────── */}
          <article className="hentry category-thesis" id="article-week1">
            <header>
              <h1 className="entry-title">
                <a href="#article-week1">Week 1 What&apos;s my topic? explore/destroy/reassemble</a>
              </h1>
              <div className="meta">
                <span className="date">
                  <time className="published" dateTime="2019-11-05">November 5, 2019</time>
                </span>
              </div>
            </header>
            <div className="body entry-content">
              <p>
                English spelling doesn&apos;t have much to do with the way English is pronounced. There is
                a spectrum of variability of this in different languages — for some, like Spanish, there is
                more correspondence than, say, a Slavic language like Czech. If you need to write a computer
                program that incorporates some knowledge of how words are pronounced, or how particular
                pronunciations correspond to spelling, you might use a database like the CMU Pronouncing
                Dictionary, which contains more than 100,000 words along with their pronunciations.
              </p>
              <p>
                But what about when you want to automatically sound out words that aren&apos;t in the
                database? Or automatically spell a word whose pronunciation isn&apos;t in the database? In
                that case, you need some kind of model that specifies the rules or patterns for spelling and
                sounding out in English. In computer science and machine learning, the terminology for the
                process of sounding out words is &ldquo;grapheme to phoneme conversion,&rdquo; and the
                process for spelling words based on their pronunciation is &ldquo;phoneme to grapheme
                conversion.&rdquo;
              </p>
              <p>
                I&apos;m a computer programmer and livecoder who often makes work that deals with how words
                are spelled and how they&apos;re pronounced. I wanted to build something I can use in my own
                practice and in my tutorials and workshops. So I made SpeechPrint — a Swiss Army knife of
                sorts, bundling the best ASR and TTS tools in one place.
              </p>

              <h2>Final Proposal</h2>
              <p>
                I&apos;m quite late with my thesis. Just got the official ok from admin that I can do it in
                1 year. Was looking forward to staying here for 2.
              </p>
              <p>
                Basically the concept is looking at how prosody might be integrated in annotation workflows.
                I felt that all the articulatory speech stuff now is like 3D animation in the 70s — most
                people don&apos;t get it right now, but eventually it&apos;ll be a big part of our lives.
                In some sense it is like vector graphics: it can be used for both illustration and text,
                where voice can be both musical and verbal, with this rich spectrum in between which we toss
                out when doing TTS.
              </p>
              <p>
                My dream is to have an interface that combines a text editor and a music DAW, allowing me
                to type speech in a way that encodes cadence and pronunciation and all that. People write
                scripts, but need actors to figure out how to say them — why not encode that in the script
                editor?
              </p>
            </div>
            <PostFooter slug="article-week1" />
          </article>

        </div>{/* end .article-list */}

        <aside id="sidebar">
          <div className="archive-block-wrapper archive-block-setting-layout-list archive-block-setting-text-alignment-left">
            <ul className="archive-group-list">
              {categories.map((cat) => (
                <li key={cat} className="archive-group">
                  <a
                    href={`#${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`}
                    className="archive-group-name-link"
                  >
                    {cat} <span className="archive-group-count">(0)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

      </section>

      <div className="page-divider" />

      <footer id="footer">
        <nav className="sqs-svg-icon--list">
          <a href="mailto:lydia@example.com" className="sqs-svg-icon--wrapper">Email</a>
          <a href="https://soundcloud.com/" className="sqs-svg-icon--wrapper">Soundcloud</a>
          <a href="https://github.com/" className="sqs-svg-icon--wrapper">GitHub</a>
        </nav>
      </footer>

    </div>
  );
}
