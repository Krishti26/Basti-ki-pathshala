import React from 'react';
import './WhyEducation.css';
import aboutImg2 from '../assets/images/about2.jpeg';

const WhyEducation = () => {
  return (
    <section className="why-education">
      <div className="content">
        <h2>Why Education is important?</h2>

        <h3>Breaking the Cycle of Poverty</h3>
        <p>
          Education offers underprivileged slum children a pathway out of poverty by providing them with the tools to succeed.
        </p>

        <h3>Empowerment and Self-Improvement</h3>
        <p>
          It gives children the confidence to dream, aspire, and change their own lives and communities.
        </p>
      </div>
      <img src={aboutImg2} alt="education" />
    </section>
  );
};

export default WhyEducation;
