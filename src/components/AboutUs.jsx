

import React from 'react';
import './AboutUs.css';
import aboutImg from '../assets/images/about1.jpeg';

const AboutUs = () => {
  return (
    <section className="about">
      <img src={aboutImg} alt="about" className="about-img" />
      <div className="about-text">
        <h2>About Us</h2>
        <h1>Lighting the Path to Change</h1>
        <p>
          At Basti Ki Pathshala Foundation, we believe education is the cornerstone of empowerment. 
          We aim to uplift underprivileged children by breaking the cycle of poverty and fostering hope.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
