import { useState, useEffect } from 'react';
import { useTextToSpeech } from './useTextToSpeech';
import CustomAudioPlayer from './CustomAudioPlayer';
import './index.css';

function App() {
  const [text, setText] = useState('');
  const { isLoading, error, audioUrl, generateSpeech } = useTextToSpeech();

  // Cleanup object URL on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const handleGenerate = () => {
    if (!text.trim()) return;
    generateSpeech(text);
  };

  return (
    <div className="app-container">
      <div className="background-gradient"></div>
      
      <main className="glass-panel">
        <header className="header">
          <h1 className="title">Vocalize</h1>
          <p className="subtitle">Transform your text into lifelike speech instantly.</p>
        </header>

        <section className="input-section">
          <textarea
            className="text-input"
            placeholder="Type or paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isLoading}
          ></textarea>
        </section>

        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        <div className="actions">
          <button 
            className={`generate-btn ${isLoading ? 'loading' : ''}`}
            onClick={handleGenerate}
            disabled={isLoading || !text.trim()}
          >
            {isLoading ? (
              <span className="spinner"></span>
            ) : (
              'Generate Speech'
            )}
          </button>
        </div>

        {audioUrl && (
          <div className="audio-player-container">
            <h3 className="audio-title">Your Audio is Ready</h3>
            <CustomAudioPlayer src={audioUrl} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
