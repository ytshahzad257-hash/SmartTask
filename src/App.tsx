import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import CoreFeatures from './components/CoreFeatures';
import TechnicalArchitecture from './components/TechnicalArchitecture';
import PerformanceOptimization from './components/PerformanceOptimization';
import ScreenshotsShowcase from './components/ScreenshotsShowcase';
import AboutDeveloper from './components/AboutDeveloper';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-x-hidden`}>
      <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <ProblemSolution />
      <CoreFeatures />
      <TechnicalArchitecture />
      <PerformanceOptimization />
      <ScreenshotsShowcase />
      <AboutDeveloper />
      <Contact />
    </div>
  );
}

export default App;