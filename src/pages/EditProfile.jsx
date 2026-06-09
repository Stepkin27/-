import { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const EditProfile = () => {
  const { currentUser, updateUser } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  if (!currentUser) {
    return <div>Loading...</div>;
  }
  
  const [formData, setFormData] = useState({
    name: currentUser.name || '',
    username: currentUser.username || '',
    bio: currentUser.bio || '',
    location: currentUser.location || '',
    email: currentUser.email || '',
    avatar: currentUser.avatar || 'https://randomuser.me/api/portraits/women/68.jpg',
  });

  const [previewAvatar, setPreviewAvatar] = useState(formData.avatar);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreviewAvatar(event.target.result);
        setFormData({...formData, avatar: event.target.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    updateUser(formData);
    navigate('/profile');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      {/* Шапка */}
      <div style={{ 
        padding: '16px 16px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        borderBottom: '1px solid #eee',
        position: 'sticky',
        top: 0,
        background: 'white',
        zIndex: 10
      }}>
        <button onClick={() => navigate('/profile')} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer' }}>←</button>
        <h2 style={{ fontSize: 18, margin: 0 }}>Edit Profile</h2>
        <button onClick={handleSubmit} style={{ background: 'none', border: 'none', color: '#0095f6', fontWeight: 600, cursor: 'pointer' }}>
          Save
        </button>
      </div>
      
      <div style={{ padding: 20 }}>
        {/* Аватар */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <img 
              src={previewAvatar} 
              style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', border: '3px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} 
            />
            <button 
              onClick={() => fileInputRef.current.click()}
              style={{ 
                position: 'absolute', 
                bottom: 0, 
                right: 0, 
                background: '#0095f6', 
                border: 'none', 
                borderRadius: '50%', 
                width: 32, 
                height: 32, 
                fontSize: 16,
                cursor: 'pointer',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              📷
            </button>
          </div>
          <input 
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            style={{ display: 'none' }}
          />
          <p style={{ fontSize: 12, color: '#666', marginTop: 8 }}>Tap to change profile photo</p>
        </div>
        
        {/* Поля формы */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Name</label>
          <input 
            type="text" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #ddd', fontSize: 16 }}
          />
        </div>
        
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Username</label>
          <input 
            type="text" 
            value={formData.username} 
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #ddd', fontSize: 16 }}
          />
          <p style={{ fontSize: 11, color: '#999', marginTop: 4 }}>This will be your unique identifier</p>
        </div>
        
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Bio</label>
          <textarea 
            value={formData.bio} 
            onChange={(e) => setFormData({...formData, bio: e.target.value})}
            rows={3}
            placeholder="Tell something about yourself..."
            style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #ddd', fontSize: 14, resize: 'none' }}
          />
          <p style={{ fontSize: 11, color: '#999', marginTop: 4 }}>{formData.bio.length}/150 characters</p>
        </div>
        
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Location</label>
          <input 
            type="text" 
            value={formData.location} 
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            placeholder="City, Country"
            style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #ddd', fontSize: 16 }}
          />
        </div>
        
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Email</label>
          <input 
            type="email" 
            value={formData.email} 
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #ddd', fontSize: 16 }}
          />
        </div>

        {/* Дополнительные настройки */}
        <div style={{ marginTop: 30, borderTop: '1px solid #eee', paddingTop: 20 }}>
          <h3 style={{ fontSize: 16, marginBottom: 16 }}>Additional Settings</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #eee' }}>
            <div>
              <div style={{ fontWeight: 500 }}>Private Account</div>
              <div style={{ fontSize: 12, color: '#666' }}>Only approved followers can see your posts</div>
            </div>
            <div style={{ width: 50, height: 28, background: '#ddd', borderRadius: 28, padding: 2 }}>
              <div style={{ width: 24, height: 24, background: 'white', borderRadius: '50%' }} />
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #eee' }}>
            <div>
              <div style={{ fontWeight: 500 }}>Push Notifications</div>
              <div style={{ fontSize: 12, color: '#666' }}>Receive notifications about activity</div>
            </div>
            <div style={{ width: 50, height: 28, background: '#0095f6', borderRadius: 28, padding: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{ width: 24, height: 24, background: 'white', borderRadius: '50%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;