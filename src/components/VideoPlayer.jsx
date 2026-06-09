import { useState, useRef } from 'react';
import ReactPlayer from 'react-player';

const VideoPlayer = ({ url, className, style, autoPlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const playerRef = useRef(null);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleProgress = (state) => {
    setProgress(state.played);
  };

  const handleSeek = (e) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (playerRef.current) {
      playerRef.current.seekTo(newProgress);
    }
  };

  const formatTime = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={className} style={{ position: 'relative', ...style }}>
      <ReactPlayer
        ref={playerRef}
        url={url}
        playing={isPlaying}
        muted={isMuted}
        loop={false}
        controls={false}
        width="100%"
        height="100%"
        style={{ position: 'absolute', top: 0, left: 0 }}
        onProgress={handleProgress}
        playsinline={true}
        config={{
          file: {
            attributes: {
              playsInline: true,
            },
          },
        }}
      />
      
      {/* Кастомные контролы */}
      <div 
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
          padding: '12px',
          zIndex: 10,
          opacity: 0,
          transition: 'opacity 0.3s',
          cursor: 'pointer'
        }}
        className="video-controls"
      >
        {/* Прогресс бар */}
        <input
          type="range"
          min={0}
          max={0.999999}
          step={0.000001}
          value={progress}
          onChange={handleSeek}
          style={{
            width: '100%',
            height: 3,
            marginBottom: 8,
            cursor: 'pointer'
          }}
        />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button 
            onClick={handlePlayPause}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: 20,
              cursor: 'pointer'
            }}
          >
            {isPlaying ? '⏸' : '▶️'}
          </button>
          
          <button 
            onClick={() => setIsMuted(!isMuted)}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: 18,
              cursor: 'pointer'
            }}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;