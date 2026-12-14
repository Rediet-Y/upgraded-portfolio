
import { useState, useEffect } from 'react';
import './About.css';

// Set your actual start dates here
const PROFESSIONAL_START_DATE = new Date(2023, 9, 26); // Update this date
const SOFTWARE_START_DATE = new Date(2025, 1, 1);

// Calculate completed years of experience
function calculateExperience(startDate) {
  const today = new Date();

  let years = today.getFullYear() - startDate.getFullYear();

  const anniversaryHasPassed =
    today.getMonth() > startDate.getMonth() ||
    (today.getMonth() === startDate.getMonth() &&
      today.getDate() >= startDate.getDate());

  if (!anniversaryHasPassed) {
    years--;
  }

  return Math.max(years, 0);
}

function About() {
  const [professionalExperience, setProfessionalExperience] = useState(() =>
    calculateExperience(PROFESSIONAL_START_DATE)
  );

  const [softwareExperience, setSoftwareExperience] = useState(() =>
    calculateExperience(SOFTWARE_START_DATE)
  );

  useEffect(() => {
    setProfessionalExperience(
      calculateExperience(PROFESSIONAL_START_DATE)
    );

    setSoftwareExperience(
      calculateExperience(SOFTWARE_START_DATE)
    );
  }, []);

  return (
    <section className="about" id="about">
      <div className="about-top">
        <span className="section-label">
          <span></span> ABOUT ME
        </span>

        <span className="about-index">01 / ABOUT</span>
      </div>

      <div className="about-layout">
        <div className="about-heading">
          <h2>
            About
            <br />
            <span>me.</span>
          </h2>

          <div className="about-experience">
            <div className="experience-item">
              <span className="experience-number">
                {professionalExperience}+
              </span>

              <div>
                <h3>Years of experience</h3>
                <p>Overall professional experience</p>
              </div>
            </div>

            {/* <div className="experience-item">
              <span className="experience-number">
                {softwareExperience}+
              </span>

              <div>
                <h3>Years in software</h3>
                <p>Since January 2025</p>
              </div>
            </div> */}
          </div>
        </div>

        <div className="about-content">
          <p className="about-intro">
            I'm a software engineer with over two year of
            experience in software development and more
            than three years of overall professional
            experience. I'm naturally curious and enjoy
            learning, exploring ideas, and understanding
            how things work.
          </p>

          <p>
            I value independence, personal growth, and
            making the most of the opportunities that come
            my way. 
          </p>

          <p>
            I'm organized and detail-oriented, and I enjoy
            taking the time to understand a problem before
            working towards a solution. 
          </p>
        </div>
      </div>

      <div className="about-quote">
        <span className="quote-mark">“</span>

        <div>
          <p>
            I once heard that humans use only 10% of their brains.
            My plan is to make it 11%.
          </p>

          <span>Because WHY NOT?</span>
        </div>

        <span className="quote-decoration">11%</span>
      </div>
    </section>
  );
}

export default About;
