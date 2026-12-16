import React from 'react';
import flower from "./assets/about.jpg";
import "./About.css";

function About1() {
  return (
    <div className="about-container">
                    <div className="about-image">
                      <img src={flower} alt="Flower Arrangement" />
                    </div>
              
                    <div className="about-content">
                      <h1>THE FLORAL FLOW TABLE</h1>
              
                      <p>
                        Each milestone, each relationship, every kind of bond calls for a
                        unique celebration. A celebration of moments and emotions that are
                        just blooming.
                      </p>
              
                      <p>
                        Aesthetically appealing to the eye, these arrangements bring beauty,
                        luxury, and elegance to every occasion.
                      </p>
                    </div>
                  </div>
  );
}

export default About1;