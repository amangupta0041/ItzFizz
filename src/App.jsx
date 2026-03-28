import React from 'react';
import Hero from './components/Hero';
import './index.css';

function App() {
  return (
    <main className="w-full bg-[#0b0b0b] min-h-[200vh]">
      <Hero />
      {/* Spacer to allow scrolling past the hero */}
      <section className="h-screen w-full flex items-center justify-center border-t border-gray-900 overflow-hidden relative">
        <div className="max-w-4xl px-8 text-center text-gray-400 relative z-10">
          <h2 className="text-3xl font-bold mb-6 text-white tracking-widest uppercase">The Journey Continues</h2>
          <p className="text-lg md:text-xl leading-relaxed font-light">
            Notice how the hero section elements respond smoothly to your scroll events. 
            This creates a highly engaging and premium user experience, often found on modern luxury platforms.
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
