import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Opportunity from './components/Opportunity';
import Curated from './components/Curated';
import Pillars from './components/Pillars';
import FAQ from './components/FAQ';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Opportunity />
        <Pillars />
        <FAQ />
        <Curated />
      </main>
      <Contact />
    </div>
  );
}

export default App;
