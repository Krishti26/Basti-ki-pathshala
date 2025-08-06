import React from 'react';
import './HeroSection.css';
import heroImg from '../assets/images/hero.jpg';

const HeroSection = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
      <div className="overlay">
        <h1>Basti Ki Pathshala Foundation</h1>
        <p>Join us in our mission to break the barriers of education in underserved communities.</p>
        <button>Donate Now</button>
      </div>
    </section>
  );
};

export default HeroSection;
