import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Work from './components/Work';
import Toolstack from './components/Toolstack';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-blue-500 selection:text-white">
      <Navbar />
      <Hero />
      <Benefits />
      <Work />
      <Toolstack />
      <Process />
      <Testimonials />
      <Contact />
    </div>
  );
}

export default App;
