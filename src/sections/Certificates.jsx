
import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  X,
  Maximize2,
} from 'lucide-react';

import certificates from '../data/certificates';
import './Certificates.css';

function Certificates() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedCertificate =
    selectedIndex !== null ? certificates[selectedIndex] : null;

  const changeCertificate = (direction) => {
    setSelectedIndex((current) =>
      (current + direction + certificates.length) % certificates.length
    );
  };

  const closeCertificate = () => {
    setSelectedIndex(null);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (selectedIndex === null) return;

      if (event.key === 'Escape') {
        closeCertificate();
      }

      if (event.key === 'ArrowLeft' && certificates.length > 1) {
        changeCertificate(-1);
      }

      if (event.key === 'ArrowRight' && certificates.length > 1) {
        changeCertificate(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section className="certificates" id="certificates">
      <div className="certificates-top">
        <span className="section-label">
          <span></span> LEARNING & GROWTH
        </span>

        <span className="certificates-index">
          03 / CERTIFICATIONS
        </span>
      </div>

      <div className="certificates-heading">
        <h2>
          Learning along
          <br />
          <span>the way.</span>
        </h2>

        <p>
          A collection of certifications and learning milestones
          that reflect my commitment to continuous growth.
        </p>
      </div>

      {certificates.length > 0 ? (
        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <button
              className="certificate-card"
              key={certificate.id}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${certificate.title}`}
            >
              <div className="certificate-image">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  loading="lazy"
                />

                <span className="certificate-zoom">
                  <Maximize2 size={18} />
                </span>
              </div>

              <div className="certificate-info">
                <span>
                  CERTIFICATE {String(index + 1).padStart(2, '0')}
                </span>

                <h3>{certificate.title}</h3>

                <p>{certificate.issuer}</p>

                {certificate.date && (
                  <small>{certificate.date}</small>
                )}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="certificates-empty">
          <div className="certificate-empty-icon">
            <Award size={30} />
          </div>

          <h3>A collection in progress.</h3>

          <p>
            Certificates and learning milestones
            will be added here.
          </p>
        </div>
      )}

      <div className="certificates-footer">
        <span>COMMITMENT TO CONTINUOUS LEARNING</span>
        <span>
          {certificates.length} {certificates.length === 1 ? 'CERTIFICATE' : 'CERTIFICATES'}
        </span>
      </div>

      {selectedCertificate && (
        <div
          className="certificate-lightbox"
          onClick={closeCertificate}
        >
          <div
            className="certificate-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="certificate-close"
              onClick={closeCertificate}
              aria-label="Close certificate"
            >
              <X size={22} />
            </button>

            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
            />

            <div className="certificate-lightbox-footer">
              <div>
                <h3>{selectedCertificate.title}</h3>
                <p>{selectedCertificate.issuer}</p>

                {selectedCertificate.date && (
                  <small>{selectedCertificate.date}</small>
                )}
              </div>

              {certificates.length > 1 && (
                <div className="certificate-navigation">
                  <button
                    onClick={() => changeCertificate(-1)}
                    aria-label="Previous certificate"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <span>
                    {selectedIndex + 1} / {certificates.length}
                  </span>

                  <button
                    onClick={() => changeCertificate(1)}
                    aria-label="Next certificate"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;
