import React from 'react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-hero-pattern bg-cover bg-center bg-no-repeat">
      {/* Stronger dark overlay for better text separation */}
      <div className="absolute inset-0 bg-black/70"></div>
      
      {/* Additional gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/80"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight animate-fade-in">
          <span className="text-white drop-shadow-2xl">Building Smarter Businesses with{' '}</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100 drop-shadow-2xl">
            AI
          </span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-white font-light mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-xl animate-fade-in-delay">
          Namta AI helps companies automate, optimize, and scale using intelligent AI agents.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-delay-2">
          <Link href="/services" className="bg-electric-blue hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg shadow-2xl border-2 border-blue-400">
            Explore Solutions
          </Link>
          <Link href="/contact" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-electric-blue font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg shadow-xl">
            Get Started
          </Link>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
