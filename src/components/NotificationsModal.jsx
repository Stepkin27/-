import { useApp } from '../context/AppContext';

const NotificationsModal = ({ onClose }) => {
  const { notifications, markNotificationRead, markAllNotificationsRead, getUserById, setViewingProfile } = useApp();

  const handleNotificationClick = (notification) => {
    markNotificationRead(notification.id);
    if (notification.type === 'follow' && notification.fromUserId) {
      const user = getUserById(notification.fromUserId);
      if (user) setViewingProfile(user);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3>Notifications</h3>
          <button onClick={markAllNotificationsRead} style={{ background: 'none', border: 'none', color: '#0095f6', cursor: 'pointer' }}>
            Mark all read
          </button>
        </div>
        
        {notifications.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: 20 }}>No notifications yet</p>
        ) : (
          <div>
            {notifications.map(notif => (
              <div 
                key={notif.id} 
                onClick={() => handleNotificationClick(notif)}
                style={{
                  padding: 12,
                  borderBottom: '1px solid #eee',
                  background: notif.read ? 'transparent' : '#f0f8ff',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontWeight: notif.read ? 400 : 600 }}>{notif.text}</div>
                <div style={{ fontSize: 11, color: '#999', marginTop: 4 }}>
                  {new Date(notif.time).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
        
        <button onClick={onClose} style={{ marginTop: 16, padding: 10, background: '#eee', border: 'none', borderRadius: 8, width: '100%', cursor: 'pointer' }}>
          Close
        </button>
      </div>
    </div>
  );
};

export default NotificationsModal;