import React, { useState } from 'react';
import { generateImageFromPrompt } from '../services/geminiService';
import { GeneratedImage, AspectRatio } from '../types';
import { Loader2, Download, Image as ImageIcon, Wand2, AlertCircle } from 'lucide-react';

interface GeneratorProps {
  onImageGenerated: (image: GeneratedImage) => void;
}

const Generator: React.FC<GeneratorProps> = ({ onImageGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setCurrentImage(null);

    try {
      const imageUrl = await generateImageFromPrompt(prompt, aspectRatio);
      setCurrentImage(imageUrl);
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        prompt,
        imageUrl,
        timestamp: Date.now(),
        aspectRatio
      };
      
      onImageGenerated(newImage);
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Input Section */}
      <div className="bg-dark-surface p-6 rounded-2xl border border-white/5 shadow-xl">
        <div className="space-y-4">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
              Describe your imagination
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A futuristic city floating in the clouds, cyberpunk style, neon lights..."
              className="w-full h-32 bg-dark border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="w-full sm:w-48">
                 <label className="block text-xs font-medium text-gray-400 mb-1">Aspect Ratio</label>
                 <select 
                    value={aspectRatio} 
                    onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                    className="w-full bg-dark border border-gray-700 text-white text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5"
                  >
                    <option value={AspectRatio.SQUARE}>Square (1:1)</option>
                    <option value={AspectRatio.WIDE}>Wide (16:9)</option>
                    <option value={AspectRatio.LANDSCAPE}>Landscape (4:3)</option>
                    <option value={AspectRatio.PORTRAIT}>Portrait (3:4)</option>
                    <option value={AspectRatio.TALL}>Tall (9:16)</option>
                  </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold text-white transition-all transform hover:scale-105 active:scale-95 ${
                loading || !prompt.trim()
                  ? 'bg-gray-700 cursor-not-allowed opacity-50'
                  : 'bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/25'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Generate
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Display Section */}
      <div className="relative min-h-[400px] w-full bg-dark-surface rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden shadow-2xl">
        {loading ? (
           <div className="text-center space-y-4 p-8">
             <div className="relative w-20 h-20 mx-auto">
               <div className="absolute inset-0 border-4 border-primary/30 rounded-full animate-pulse"></div>
               <div className="absolute inset-0 border-t-4 border-primary rounded-full animate-spin"></div>
             </div>
             <p className="text-gray-400 animate-pulse">Dreaming up your masterpiece...</p>
           </div>
        ) : currentImage ? (
          <div className="relative group w-full h-full flex flex-col items-center">
            <img 
              src={currentImage} 
              alt={prompt} 
              className="max-w-full max-h-[600px] object-contain shadow-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-end">
              <p className="text-white text-sm line-clamp-2 max-w-[70%] text-left">{prompt}</p>
              <a 
                href={currentImage} 
                download={`imageai-${Date.now()}.png`}
                className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg text-white transition-colors"
                title="Download Image"
              >
                <Download className="w-5 h-5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500 p-8">
            <div className="w-20 h-20 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-10 h-10 opacity-50" />
            </div>
            <p className="text-lg font-medium">Ready to create?</p>
            <p className="text-sm">Enter a prompt above to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Generator;