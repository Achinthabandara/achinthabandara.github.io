import React, { useState, useEffect } from 'react';
import Typewriter from 'typewriter-effect';
import { Fade } from 'react-awesome-reveal';

import endpoints from '../constants/endpoints';
import Social from './Social';
import FallbackSpinner from './FallbackSpinner';

import '../css/home.css';

function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.home, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.error('Error loading home data:', err));
  }, []);

  if (!data) {
    return <FallbackSpinner />;
  }

  return (
    <Fade triggerOnce className="home-fade-container">
      <div className="hero">

        <div className="bento">

          <div className="tile hero-intro span-4 rspan-2">

            {data.status && (
              <span className="hero-eyebrow">
                {data.status}
              </span>
            )}

            <h1 className="hero-name">
              {data.name}
            </h1>

            <p className="hero-identity">
              Computing Undergraduate
            </p>

            <div className="hero-roles">
              <Typewriter
                options={{
                  loop: true,
                  autoStart: true,
                  strings: data.roles || [],
                }}
              />
            </div>

            {data.tagline && (
              <p className="hero-tagline">
                {data.tagline}
              </p>
            )}

            <div className="hero-cta">

              <a
                className="btn-pill btn-accent"
                href="#projects"
              >
                View my work
              </a>

              <a
                className="btn-pill btn-ghost"
                href="#about"
              >
                About me
              </a>

              {data.resumeUrl && (
                <a
                  className="btn-pill btn-ghost"
                  href={data.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View CV
                </a>
              )}

            </div>

          </div>

          <a
            href="https://github.com/Achinthabandara"
            target="_blank"
            rel="noopener noreferrer"
            className="tile github-profile span-2"
            aria-label="Visit Achintha Bandara GitHub profile"
          >
            <img
              src="images/github.png"
              alt="Achintha Bandara GitHub Profile"
            />
          </a>

          <div className="tile hero-social span-2">

            <span className="tile-label">
              Find me
            </span>

            <Social />

          </div>

        </div>

      </div>
    </Fade>
  );
}

export default Home;