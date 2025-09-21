import React from 'react';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import ProfileSkills from '../components/ProfileSkills.jsx';
import FeaturedProjects from '../components/FeaturedProjects.jsx';
import Passions from '../components/Passions.jsx';
import Contact from '../components/Contact.jsx';

function Home() {
  return (
    <>
      <Hero />
      <About />
      <ProfileSkills />
      <FeaturedProjects />
      <Passions />
      <Contact />
    </>
  );
}

export default Home;