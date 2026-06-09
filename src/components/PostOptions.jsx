import { useState } from 'react';
import { useApp } from '../context/AppContext';

const PostOptions = ({ post, onClose }) => {
  const { deletePost, editPost, collections, addToCollection, currentUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [newCaption, setNewCaption] = useState(post.caption);
  const [showCollections, setShowCollections] = useState(false);
  
  const isOwnPost = post.userId === currentUser.id;
  const userCollections = collections.filter(c => c.userId === currentUser.id);
  const isInCollection = (collectionId) => collections.find(c => c.id === collectionId)?.posts.includes(post.id);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(post.id);
      onClose();
    }
  };

  const handleEdit = () => {
    if (isEditing) {
      editPost(post.id, newCaption);
      setIsEditing(false);
      onClose();
    } else {
      setIsEditing(true);
    }
  };

  if (isEditing) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <h3>Edit Caption</h3>
          <textarea 
            value={newCaption} 
            onChange={(e) => setNewCaption(e.target.value)}
            rows={3}
            style={{ width: '100%', padding: 10, margin: '12px 0', borderRadius: 8, border: '1px solid #ddd' }}
          />
          <button onClick={handleEdit} style={{ background: '#0095f6', color: 'white', padding: 10, border: 'none', borderRadius: 8, width: '100%', cursor: 'pointer' }}>
            Save
          </button>
          <button onClick={() => setIsEditing(false)} style={{ marginTop: 8, padding: 10, background: '#eee', border: 'none', borderRadius: 8, width: '100%', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  if (showCollections) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <h3>Save to Collection</h3>
          {userCollections.map(collection => (
            <div 
              key={collection.id}
              onClick={() => {
                if (isInCollection(collection.id)) {
                  alert('Already in this collection');
                } else {
                  addToCollection(collection.id, post.id);
                  alert(`Added to ${collection.name}`);
                  onClose();
                }
              }}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderBottom: '1px solid #eee', cursor: 'pointer' }}
            >
              <span style={{ fontSize: 24 }}>{collection.icon}</span>
              <div>
                <div style={{ fontWeight: 600 }}>{collection.name}</div>
                <div style={{ fontSize: 12, color: '#666' }}>{collection.posts.length} items</div>
              </div>
            </div>
          ))}
          <button onClick={onClose} style={{ marginTop: 12, padding: 10, background: '#eee', border: 'none', borderRadius: 8, width: '100%', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {isOwnPost && (
          <>
            <button onClick={handleEdit} style={{ display: 'block', width: '100%', padding: 12, background: 'none', border: 'none', textAlign: 'left', fontSize: 16, cursor: 'pointer' }}>
              ✏️ Edit caption
            </button>
            <button onClick={handleDelete} style={{ display: 'block', width: '100%', padding: 12, background: 'none', border: 'none', textAlign: 'left', fontSize: 16, color: '#e4405f', cursor: 'pointer' }}>
              🗑️ Delete post
            </button>
          </>
        )}
        <button onClick={() => setShowCollections(true)} style={{ display: 'block', width: '100%', padding: 12, background: 'none', border: 'none', textAlign: 'left', fontSize: 16, cursor: 'pointer' }}>
          📁 Save to collection
        </button>
        <button onClick={onClose} style={{ marginTop: 8, padding: 10, background: '#eee', border: 'none', borderRadius: 8, width: '100%', cursor: 'pointer' }}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default PostOptions;