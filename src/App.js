import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkSection from './components/WorkSection';
import ClientsSection from './components/ClientsSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      
              {/* Work Section */}
              <WorkSection />
      
      <ClientsSection />
    </div>
  );
}

export default App;
