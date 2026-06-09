import { useState } from 'react';
import { useApp } from '../context/AppContext';

const Post = ({ post }) => {
  const { likePost, savePost, setCurrentPost, setShowComments } = useApp();
  const [imageError, setImageError] = useState(false);
  
  // Локальное состояние для анимации лайка
  const [animateLike, setAnimateLike] = useState(false);

  const timeAgo = (date) => {
    if (!date) return 'just now';
    const diff = Date.now() - new Date(date).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const handleLike = () => {
    likePost(post.id);
    setAnimateLike(true);
    setTimeout(() => setAnimateLike(false), 300);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="post-card">
      {/* Шапка поста */}
      <div className="post-header">
        <img 
          src={post.userAvatar} 
          alt={post.userName} 
          className="avatar" 
        />
        <span className="post-name">{post.userName}</span>
        <span className="post-time">{timeAgo(post.time)}</span>
      </div>

      {/* Медиа контент */}
      {!imageError ? (
        <img 
          src={post.mediaUrl || post.image} 
          alt="post content" 
          className="post-image"
          onError={handleImageError}
        />
      ) : (
        <div className="post-image" style={{ 
          background: '#f0f0f0', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          color: '#999',
          fontSize: 14
        }}>
          ⚠️ Image failed to load
        </div>
      )}

      {/* Подпись */}
      {post.caption && (
        <div className="post-caption">
          <strong>{post.userName}</strong> {post.caption}
        </div>
      )}

      {/* Действия */}
      <div className="post-actions">
        <button 
          onClick={handleLike} 
          className={animateLike ? 'liked' : ''}
          aria-label="like"
        >
          {post.liked ? '❤️' : '🤍'} {post.likes || 0}
        </button>
        <button 
          onClick={() => {
            setCurrentPost(post);
            setShowComments(true);
          }}
          aria-label="comment"
        >
          💬 {post.comments?.length || 0}
        </button>
        <button aria-label="share">📤</button>
        <button 
          onClick={() => savePost(post.id)}
          aria-label="save"
        >
          {post.saved ? '🔖' : '📌'}
        </button>
      </div>

      {/* Предпросмотр комментариев (если есть) */}
      {post.comments?.length > 0 && (
        <div className="comment-section">
          <div className="comment">
            <strong>{post.comments[0].userName}</strong>
            <span>{post.comments[0].text}</span>
          </div>
          {post.comments.length > 1 && (
            <button 
              onClick={() => {
                setCurrentPost(post);
                setShowComments(true);
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#8e8e93',
                fontSize: 12,
                marginTop: 6,
                cursor: 'pointer'
              }}
            >
              View all {post.comments.length} comments
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Post;