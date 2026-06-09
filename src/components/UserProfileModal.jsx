import { useApp } from '../context/AppContext';

const UserProfileModal = ({ user, onClose }) => {
  const { followUser, currentUser, setViewingProfile } = useApp();
  const isCurrentUser = user.id === currentUser.id;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ textAlign: 'center' }}>
          <img src={user.avatar} style={{ width: 100, height: 100, borderRadius: '50%', marginBottom: 12 }} />
          <h3>{user.name}</h3>
          <p style={{ color: '#666', fontSize: 14 }}>{user.username}</p>
          <p style={{ margin: '8px 0', fontSize: 14 }}>{user.bio}</p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, margin: '16px 0' }}>
            <div><strong>{user.postsCount}</strong><br />Posts</div>
            <div><strong>{user.followers.toLocaleString()}</strong><br />Followers</div>
            <div><strong>{user.following.toLocaleString()}</strong><br />Following</div>
          </div>
          
          {!isCurrentUser && (
            <button 
              onClick={() => followUser(user.id)}
              style={{
                background: user.isFollowing ? '#efefef' : '#0095f6',
                color: user.isFollowing ? '#000' : 'white',
                padding: '10px 20px',
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              {user.isFollowing ? 'Unfollow' : 'Follow'}
            </button>
          )}
        </div>
        
        <button onClick={onClose} style={{ marginTop: 20, padding: 10, background: '#eee', border: 'none', borderRadius: 8, width: '100%', cursor: 'pointer' }}>
          Close
        </button>
      </div>
    </div>
  );
};

export default UserProfileModal;