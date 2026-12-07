
import { ArrowUpRight, Code2, Lightbulb, Heart } from 'lucide-react';
import './About.css';

function About() {
  return (
    <section className="about" id="about">
      <div className="about-top">
        <span className="section-label">
          <span></span> A LITTLE ABOUT ME
        </span>

        <span className="about-index">01 / ABOUT</span>
      </div>

      <div className="about-layout">
        <div className="about-heading">
          <h2>
            More than
            <br />
            <span>just code.</span>
          </h2>

          {/* <p className="about-heading-note">
            A curious mind, an organized approach,
            and a genuine interest in making things better.
          </p> */}
        </div>

        <div className="about-content">
          <p className="about-intro">
            I'm a software engineer driven by curiosity,
            continuous growth, and the desire to build
            meaningful things.
          </p>

          <p>
            I value independence, personal development,
            and making the most of every opportunity to
            learn and create.
          </p>

          <p>
            I bring an organized, detail-oriented mindset
            to my work. I enjoy understanding how things
            work, refining the details, and building
            solutions I'm proud of.
          </p>

          {/* <a href="#projects" className="about-link">
            Explore my work <ArrowUpRight size={16} />
          </a> */}
        </div>
      </div>

      {/* <div className="about-values">
        <div className="about-value">
          <div className="about-value-icon">
            <Code2 size={21} />
          </div>
          <div>
            <h3>Thoughtful development</h3>
            <p>Building practical, well-structured digital solutions.</p>
          </div>
        </div>

        <div className="about-value">
          <div className="about-value-icon">
            <Lightbulb size={21} />
          </div>
          <div>
            <h3>Continuous learning</h3>
            <p>Staying curious and improving through every project.</p>
          </div>
        </div>

        <div className="about-value">
          <div className="about-value-icon">
            <Heart size={21} />
          </div>
          <div>
            <h3>Attention to detail</h3>
            <p>Caring about the little things that make a difference.</p>
          </div>
        </div>
      </div> */}

      <div className="about-quote">
        <span className="quote-mark">“</span>
        <div>
          <p>
            I once read that humans use only 10% of their brains.
            My plan is to make it 11%.
          </p>
          <span>BECAUSE WHY NOT?</span>
        </div>
        <span className="quote-decoration">11%</span>
      </div>
    </section>
  );
}

export default About;
