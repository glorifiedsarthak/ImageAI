import React, { useState } from 'react';
import Header from './components/Header';
import Generator from './components/Generator';
import Gallery from './components/Gallery';
import { GeneratedImage } from './types';

const App: React.FC = () => {
  const [history, setHistory] = useState<GeneratedImage[]>([]);

  const handleImageGenerated = (image: GeneratedImage) => {
    setHistory(prev => [...prev, image]);
  };

  return (
    <div className="min-h-screen bg-dark text-gray-100 font-sans selection:bg-primary/30 selection:text-white">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Text */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-pink-500 animate-gradient-x">
              Turn Words into Art
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Unleash your creativity with Gemini AI. Simply describe what you want to see, and watch it come to life in seconds.
          </p>
        </div>

        <Generator onImageGenerated={handleImageGenerated} />
        
        <Gallery images={history} />
      </main>
      
      <footer className="border-t border-white/5 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} ImageAI. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;