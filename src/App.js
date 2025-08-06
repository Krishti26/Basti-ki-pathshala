import React from 'react';
import AboutUs from './components/AboutUs';
import HeroSection from './components/HeroSection';
import JoinTeam from './components/JoinTeam';
import WhyEducation from './components/WhyEducation';
import Navbar from './components/Navbar';

function App() {
  return (
    <div>
   
    <Navbar/>
      <HeroSection />
      <AboutUs />
      <WhyEducation />
      <JoinTeam />
    </div>
  );
}

export default App;
