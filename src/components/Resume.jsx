import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Fade } from 'react-awesome-reveal';
import Header from './Header';
import Contact from './Contact';
import endpoints from '../constants/endpoints';
import FallbackSpinner from './FallbackSpinner';
import '../css/resume.css';

function Resume(props) {
  const { header } = props;
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.resume, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  return (
    <>
      <Header title={header} />
      <div className="section-content-container">
        {data ? (
          <Fade triggerOnce>
            <div className="bento">
              <div className="tile resume-main-tile span-4">
                {data.label && (
                  <span className="tile-label">{data.label}</span>
                )}
                <h3 className="resume-title">{data.title}</h3>
                {data.subtitle && (
                  <p className="resume-subtitle">{data.subtitle}</p>
                )}
                {data.description && (
                  <p className="resume-description">{data.description}</p>
                )}
                <div className="resume-actions">
                  <a
                    className="btn-pill btn-accent"
                    href={data.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Resume
                  </a>
                  <a
                    className="btn-pill btn-ghost"
                    href={data.resumeUrl}
                    download={data.fileName || 'Achintha_Bandara_CV.pdf'}
                  >
                    Download CV
                  </a>
                </div>
              </div>

              <Contact />
            </div>
          </Fade>
        ) : <FallbackSpinner />}
      </div>
    </>
  );
}

Resume.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Resume;
