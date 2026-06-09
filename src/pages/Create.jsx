import { useState } from 'react';
import { useApp } from '../context/AppContext';
import MediaUploader from '../components/MediaUploader';

const Create = () => {
  const { addPost, addStory } = useApp();
  const [showUploader, setShowUploader] = useState(false);
  const [uploadType, setUploadType] = useState('post'); // 'post' или 'story'

  const handleMediaSelect = (media) => {
    if (uploadType === 'post') {
      addPost({
        image: media.url,
        mediaType: media.type,
        caption: media.caption,
        category: media.category
      });
    } else {
      addStory(media.url);
    }
  };

  const openUploader = (type) => {
    setUploadType(type);
    setShowUploader(true);
  };

  return (
    <div style={{ paddingBottom: 80 }}>
      <h2 style={{ padding: '20px 16px 0', fontSize: 24, margin: 0 }}>Create</h2>
      <p style={{ padding: '0 16px 16px', color: '#666' }}>Share your world with others</p>

      {/* Your story */}
      <div style={{ padding: '0 16px', marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, marginBottom: 12 }}>Your story</h3>
        <div style={{ display: 'flex', gap: 20, overflowX: 'auto' }}>
          {['Alexandra', 'Jordan', 'Casey', 'Rile'].map((user, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'linear-gradient(45deg, #e4405f, #f77737)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 24 }}>
                {user[0]}
              </div>
              <span style={{ fontSize: 12 }}>{user}</span>
            </div>
          ))}
          <div style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => openUploader('story')}>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: '#efefef', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>+</div>
            <span style={{ fontSize: 12 }}>Create new</span>
          </div>
        </div>
      </div>

      {/* Create new options */}
      <div style={{ padding: '0 16px' }}>
        <h3 style={{ fontSize: 16, marginBottom: 12 }}>Create new</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button onClick={() => openUploader('post')} className="create-btn">📸 Photo</button>
          <button onClick={() => openUploader('post')} className="create-btn">🎥 Video</button>
          <button onClick={() => alert('Coming soon')} className="create-btn">📁 Collection</button>
          <button onClick={() => alert('Coming soon')} className="create-btn">📝 Article</button>
          <button onClick={() => openUploader('story')} className="create-btn">📖 Story</button>
        </div>
      </div>

      {showUploader && (
        <MediaUploader 
          type={uploadType}
          onMediaSelect={handleMediaSelect}
          onClose={() => setShowUploader(false)}
        />
      )}
    </div>
  );
};

export default Create;