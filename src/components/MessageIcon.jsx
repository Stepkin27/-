import { useApp } from '../context/AppContext';

const MessageIcon = () => {
  const { getUnreadMessagesCount, setShowMessages } = useApp();
  const unreadCount = getUnreadMessagesCount();

  return (
    <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setShowMessages(true)}>
      <span style={{ fontSize: 24 }}>💬</span>
      {unreadCount > 0 && (
        <span style={{
          position: 'absolute',
          top: -5,
          right: -10,
          background: '#e4405f',
          color: 'white',
          borderRadius: '50%',
          padding: '2px 6px',
          fontSize: 10,
          fontWeight: 'bold',
        }}>
          {unreadCount}
        </span>
      )}
    </div>
  );
};

export default MessageIcon;