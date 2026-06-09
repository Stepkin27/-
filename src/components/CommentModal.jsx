import { useState } from 'react';
import { useApp } from '../context/AppContext';

const CommentModal = ({ onClose }) => {
  const { currentPost, addComment } = useApp();
  const [commentText, setCommentText] = useState('');

  const handleSubmit = () => {
    if (commentText.trim()) {
      addComment(currentPost.id, commentText);
      setCommentText('');
      onClose();
    }
  };

  if (!currentPost) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3 style={{ marginBottom: 16 }}>Comments</h3>
        <div style={{ maxHeight: 300, overflowY: 'auto' }}>
          {currentPost.comments.map(comment => (
            <div key={comment.id} className="comment">
              <strong>{comment.userName}</strong>
              <span>{comment.text}</span>
            </div>
          ))}
        </div>
        <textarea 
          placeholder="Add a comment..." 
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          rows={3}
          style={{ width: '100%', marginTop: 16, padding: 8, borderRadius: 8 }}
        />
        <button 
          onClick={handleSubmit}
          style={{ marginTop: 12, padding: 10, background: '#0095f6', color: 'white', border: 'none', borderRadius: 8, width: '100%', cursor: 'pointer' }}
        >
          Post Comment
        </button>
        <button onClick={onClose} style={{ marginTop: 8, padding: 10, background: '#eee', border: 'none', borderRadius: 8, width: '100%', cursor: 'pointer' }}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default CommentModal;