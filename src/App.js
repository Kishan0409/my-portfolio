import React, { useState } from 'react';
import './App.css';
import Hero from './Hero';

// Animated Background Component
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
    </div>
  );
};

// Sidebar Navigation
const Sidebar = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'hero', icon: 'fas fa-home', label: 'Home' },
    { id: 'about', icon: 'fas fa-user', label: 'About' },
    { id: 'skills', icon: 'fas fa-code', label: 'Skills' },
    { id: 'projects', icon: 'fas fa-briefcase', label: 'Work' },
    { id: 'contact', icon: 'fas fa-envelope', label: 'Contact' }
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 md:hidden bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-20 bg-gray-800 bg-opacity-90 backdrop-blur-lg z-40 flex flex-col items-center py-8 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
            KR
          </div>
        </div>

        <nav className="flex-1 flex flex-col space-y-4">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setIsOpen(false);
              }}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group relative ${activeSection === item.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              title={item.label}
            >
              <i className={item.icon}></i>
              <span className="absolute left-16 bg-gray-800 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="flex flex-col space-y-3">
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
            <i className="fab fa-github text-lg"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
            <i className="fab fa-linkedin text-lg"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
            <i className="fab fa-twitter text-lg"></i>
          </a>
        </div>
      </div>
    </>
  );
};

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <AnimatedBackground />
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Add other sections below like Hero, About, Skills, etc. */}
      <Hero />
     
    </div>
  );
}

export default App;
