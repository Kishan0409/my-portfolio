import React, { useState, useEffect } from "react";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Radial background based on mouse position */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)`
        }}
      ></div>

      <div className="text-center z-10 px-4">
        {/* Floating logo circle */}
        <div className="floating-card mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-4xl font-bold shadow-2xl">
            SC
          </div>
        </div>

        {/* Main name/title */}
        <h1 className="text-6xl md:text-8xl font-bold mb-4 slide-in">
          Kishan <span className="text-gradient">Rai</span>
        </h1>

        {/* Tagline */}
        <div className="text-xl md:text-2xl text-gray-300 mb-8 slide-in" style={{ animationDelay: "0.2s" }}>
          <span className="inline-block">Frontend Developer</span>
          <span className="mx-4 text-blue-400">•</span>
          <span className="inline-block">React Enthusiast</span>
          <span className="mx-4 text-purple-400">•</span>
          <span className="inline-block">UI/UX Lover</span>
        </div>

        {/* Description */}
        <p className="text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed slide-in" style={{ animationDelay: "0.4s" }}>
          Crafting beautiful, responsive web experiences with modern technologies.
          Fresh graduate with a passion for clean code and innovative design.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center slide-in" style={{ animationDelay: "0.6s" }}>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 glow-effect">
            <i className="fas fa-rocket mr-2"></i>
            View My Work
          </button>
          <button className="border-2 border-blue-500 text-blue-400 px-8 py-4 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300">
            <i className="fas fa-download mr-2"></i>
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
