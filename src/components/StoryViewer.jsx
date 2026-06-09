import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

const StoryViewer = ({ onClose }) => {
  const { stories, currentStoryIndex, setCurrentStoryIndex, markStorySeen } = useApp();
  const [progress, setProgress] = useState(0);
  const story = stories[currentStoryIndex];

  useEffect(() => {
    if (!story) return;
    
    if (!story.seen) markStorySeen(story.id);
    
    const duration = 5000; // 5 секунд на историю
    const interval = 50; // обновление каждые 50мс
    let currentProgress = 0;
    
    const timer = setInterval(() => {
      currentProgress += (interval / duration) * 100;
      if (currentProgress >= 100) {
        clearInterval(timer);
        if (currentStoryIndex < stories.length - 1) {
          setProgress(0);
          setCurrentStoryIndex(currentStoryIndex + 1);
        } else {
          onClose();
        }
      } else {
        setProgress(currentProgress);
      }
    }, interval);
    
    return () => clearInterval(timer);
  }, [currentStoryIndex, story]);

  const handleNext = () => {
    if (currentStoryIndex < stories.length - 1) {
      setProgress(0);
      setCurrentStoryIndex(currentStoryIndex + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStoryIndex > 0) {
      setProgress(0);
      setCurrentStoryIndex(currentStoryIndex - 1);
    }
  };

  if (!story) return null;

  return (
    <div className="story-viewer" onClick={onClose}>
      <div style={{ position: 'relative', width: '100%', height: '100%', background: '#000' }}>
        {/* Прогресс-бар */}
        <div style={{ position: 'absolute', top: 20, left: 20, right: 20, zIndex: 20, display: 'flex', gap: 4 }}>
          {stories.map((_, idx) => (
            <div key={idx} style={{ flex: 1, height: 2, background: 'rgba(255,255,255,0.3)', borderRadius: 2 }}>
              <div style={{ width: idx === currentStoryIndex ? `${progress}%` : idx < currentStoryIndex ? '100%' : '0%', height: '100%', background: 'white', borderRadius: 2 }} />
            </div>
          ))}
        </div>
        
        {/* Контент истории */}
        {story.image && (
          <img src={story.image} alt="story" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        )}
        
        {/* Информация об авторе */}
        <div style={{ position: 'absolute', bottom: 40, left: 20, right: 20, zIndex: 20, color: 'white', textAlign: 'center' }}>
          <img src={story.avatar} alt="" style={{ width: 50, height: 50, borderRadius: '50%', marginBottom: 8 }} />
          <div style={{ fontWeight: 'bold' }}>{story.userName}</div>
        </div>
        
        {/* Зоны для переключения */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: '30%', height: '100%', zIndex: 15 }} onClick={(e) => { e.stopPropagation(); handlePrev(); }} />
        <div style={{ position: 'absolute', right: 0, top: 0, width: '70%', height: '100%', zIndex: 15 }} onClick={(e) => { e.stopPropagation(); handleNext(); }} />
        
        {/* Кнопка закрытия */}
        <button onClick={onClose} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: 'white', fontSize: 28, zIndex: 20, cursor: 'pointer' }}>✕</button>
      </div>
    </div>
  );
};

export default StoryViewer;