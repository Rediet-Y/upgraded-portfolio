
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="hero-line"></span>
          SOFTWARE DEVELOPER
        </div>

        <h1>
          Hello, I'm
          <span>Rediet Yakob.</span>
        </h1>

        <p className="hero-description">
          I build thoughtful digital experiences, combining
          frontend interfaces with reliable backend solutions.
        </p>

        <p className="hero-secondary">
          Curious by nature. Detail-oriented by design.
          Always learning, always building.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="hero-primary">
            Explore my work <ArrowUpRight size={17} />
          </a>

          <a href="#about" className="hero-secondary-link">
            More about me <ArrowDown size={16} />
          </a>
        </div>

        <div className="hero-note">
          <Sparkles size={16} />
          <span>
            Currently growing, creating, and making things happen.
          </span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-frame">
          <div className="hero-image-placeholder">
            <span>YOUR PORTRAIT</span>
            <small>Replace with your photo</small>
          </div>
        </div>

        <div className="hero-side-label">
          INDEPENDENT THINKER · CONTINUOUS LEARNER
        </div>

        <div className="hero-stamp">
          <span>R</span>
          <small>EST. 2026</small>
        </div>
      </div>

      <div className="hero-bottom">
        <span>BASED IN ETHIOPIA</span>
        <span>FRONTEND · BACKEND · FULL-STACK</span>
        <a href="#about">
          SCROLL TO EXPLORE <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}

export default Hero;
