import React, { useState, useRef, useEffect } from 'react';

const CustomAudioPlayer = ({ src }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);
  const progressBarRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    
    const setAudioData = () => {
      setDuration(audio.duration);
      progressBarRef.current.max = audio.duration;
    };

    const setAudioTime = () => {
      setCurrentTime(audio.currentTime);
      progressBarRef.current.value = audio.currentTime;
      // Update progress bar background for standard styling
      progressBarRef.current.style.setProperty(
        '--seek-before-width',
        `${(progressBarRef.current.value / duration) * 100}%`
      );
    };
    
    // Auto play setup if needed
    if (audio) {
      audio.addEventListener('loadedmetadata', setAudioData);
      audio.addEventListener('timeupdate', setAudioTime);
      audio.addEventListener('ended', () => {
        setIsPlaying(false);
        setCurrentTime(0);
        progressBarRef.current.value = 0;
        progressBarRef.current.style.setProperty('--seek-before-width', `0%`);
      });

      // Attempt autoplay
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.log("Autoplay prevented:", err);
      });
    }

    return () => {
      if (audio) {
        audio.removeEventListener('loadedmetadata', setAudioData);
        audio.removeEventListener('timeupdate', setAudioTime);
        audio.removeEventListener('ended', () => setIsPlaying(false));
      }
    };
  }, [src, duration]);

  const togglePlayPause = () => {
    const prevValue = isPlaying;
    setIsPlaying(!prevValue);
    if (!prevValue) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  };

  const changeRange = () => {
    audioRef.current.currentTime = progressBarRef.current.value;
    setCurrentTime(progressBarRef.current.value);
    progressBarRef.current.style.setProperty(
      '--seek-before-width',
      `${(progressBarRef.current.value / duration) * 100}%`
    );
  };

  const calculateTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const returnedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    const seconds = Math.floor(secs % 60);
    const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${returnedMinutes}:${returnedSeconds}`;
  };

  return (
    <div className="custom-audio-player">
      <audio ref={audioRef} src={src} preload="metadata"></audio>
      
      <button className="play-pause-btn" onClick={togglePlayPause}>
        {isPlaying ? (
          <svg viewBox="0 0 24 24" fill="currentColor" className="icon">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" className="icon">
            <path d="M8 5v14l11-7z"/>
          </svg>
        )}
      </button>

      <div className="timeline-container">
        <div className="time-display">{calculateTime(currentTime)}</div>
        <div className="progress-container">
          <input 
            type="range" 
            className="progress-bar" 
            defaultValue="0" 
            ref={progressBarRef}
            onChange={changeRange}
            step="0.01"
            max={duration ? duration : 0}
          />
        </div>
        <div className="time-display">{duration && !isNaN(duration) ? calculateTime(duration) : '00:00'}</div>
      </div>
    </div>
  );
};

export default CustomAudioPlayer;
