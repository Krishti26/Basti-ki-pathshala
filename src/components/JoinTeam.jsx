import React from 'react';
import './JoinTeam.css';
import teamImg from '../assets/images/team.jpg';

const JoinTeam = () => {
  return (
    <section className="join-team">
      <img src={teamImg} alt="team" className="team-img" />
      <div className="team-text">
        <h2>Join Our</h2>
        <h1>TEAM</h1>
        <p>
          We're not just building a team – we're assembling a force for change.
          Join our journey to educate, inspire, and empower.
        </p>
        <div className="buttons">
          <button className="donate">Donate Now</button>
          <button className="about">About Us</button>
        </div>
      </div>
    </section>
  );
};

export default JoinTeam;