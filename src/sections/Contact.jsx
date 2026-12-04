
import { useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  ExternalLink,
  BriefcaseBusiness,
} from 'lucide-react';

import './Contact.css';

const EMAIL = 'redietyakobw@gmail.com';
const LINKEDIN_URL = 'https://linkedin.com/in/rediet-yakob-a5973528b/';
const UPWORK_URL = 'https://www.upwork.com/freelancers/YOUR_USERNAME';

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('Unable to copy email:', error);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-top">
        <span className="section-label">
          <span></span> LET'S CONNECT
        </span>

        <span className="contact-index">04 / CONTACT</span>
      </div>

      <div className="contact-heading">
        <span className="contact-eyebrow">
          HAVE A PROJECT IN MIND?
        </span>

        <h2>
          Let's create
          <br />
          something <span>meaningful.</span>
        </h2>

        <p>
          Whether you have a project, an opportunity,
          or simply want to connect, I'd be happy
          to hear from you.
        </p>

        <a href={`mailto:${EMAIL}`} className="contact-main-button">
          Get in touch <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="contact-cards">
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <div className="contact-card-icon">
            <span className="linkedin-text-icon">in</span>
          </div>

          <div className="contact-card-info">
            <span>PROFESSIONAL NETWORK</span>
            <h3>LinkedIn</h3>
            <p>Let's connect professionally.</p>
          </div>

          <ArrowUpRight className="contact-card-arrow" size={20} />
        </a>

        <a
          href={UPWORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <div className="contact-card-icon">
            <BriefcaseBusiness size={22} />
          </div>

          <div className="contact-card-info">
            <span>FREELANCE PROFILE</span>
            <h3>Upwork</h3>
            <p>Find me and let's work together.</p>
          </div>

          <ArrowUpRight className="contact-card-arrow" size={20} />
        </a>

        <div className="contact-card contact-email-card">
          <div className="contact-card-icon">
            <Mail size={22} />
          </div>

          <div className="contact-card-info">
            <span>DROP ME AN EMAIL</span>
            <h3>{EMAIL}</h3>
            <a href={`mailto:${EMAIL}`}>
              Send an email <ExternalLink size={12} />
            </a>
          </div>

          <button
            className="contact-copy-button"
            onClick={copyEmail}
            aria-label="Copy email address"
            title="Copy email"
          >
            {copied ? <Check size={19} /> : <Copy size={19} />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <div className="contact-bottom">
        <p>
          Good things start with a conversation.
        </p>
        <span>LOOKING FORWARD TO HEARING FROM YOU.</span>
      </div>
    </section>
  );
}

export default Contact;
