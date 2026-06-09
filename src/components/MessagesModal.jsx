import { useState } from 'react';
import { useApp } from '../context/AppContext';

const MessagesModal = ({ onClose }) => {
  const { messages, currentUser, users, sendMessage, markMessagesRead, setSelectedChatUser, selectedChatUser, getUserById } = useApp();
  const [messageText, setMessageText] = useState('');
  
  // Получаем уникальные чаты
  const chats = {};
  messages.forEach(m => {
    if (m.toUserId === currentUser.id) {
      chats[m.fromUserId] = getUserById(m.fromUserId);
    } else if (m.fromUserId === currentUser.id) {
      chats[m.toUserId] = getUserById(m.toUserId);
    }
  });
  
  const chatUsers = Object.values(chats);
  const chatMessages = selectedChatUser 
    ? messages.filter(m => 
        (m.fromUserId === currentUser.id && m.toUserId === selectedChatUser.id) ||
        (m.fromUserId === selectedChatUser.id && m.toUserId === currentUser.id)
      )
    : [];

  const handleSendMessage = () => {
    if (messageText.trim() && selectedChatUser) {
      sendMessage(selectedChatUser.id, messageText);
      setMessageText('');
    }
  };

  const handleSelectChat = (user) => {
    setSelectedChatUser(user);
    markMessagesRead(user.id);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 400, width: '90%', height: '70vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3>Messages</h3>
          {selectedChatUser && (
            <button onClick={() => setSelectedChatUser(null)} style={{ background: 'none', border: 'none', fontSize: 16, cursor: 'pointer' }}>
              ← Back
            </button>
          )}
        </div>
        
        {!selectedChatUser ? (
          // Список чатов
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {chatUsers.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#666', padding: 20 }}>No messages yet</p>
            ) : (
              chatUsers.map(user => {
                const lastMessage = messages.filter(m => 
                  (m.fromUserId === user.id && m.toUserId === currentUser.id) ||
                  (m.fromUserId === currentUser.id && m.toUserId === user.id)
                ).pop();
                const unreadCount = messages.filter(m => m.fromUserId === user.id && m.toUserId === currentUser.id && !m.read).length;
                
                return (
                  <div 
                    key={user.id} 
                    onClick={() => handleSelectChat(user)}
                    style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderBottom: '1px solid #eee', cursor: 'pointer' }}
                  >
                    <img src={user.avatar} style={{ width: 50, height: 50, borderRadius: '50%' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: unreadCount > 0 ? 700 : 400 }}>{user.name}</div>
                      <div style={{ fontSize: 12, color: '#666' }}>{lastMessage?.text?.substring(0, 40)}</div>
                    </div>
                    {unreadCount > 0 && (
                      <span style={{ background: '#e4405f', color: 'white', borderRadius: '50%', padding: '2px 8px', fontSize: 12 }}>
                        {unreadCount}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : (
          // Окно чата
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, borderBottom: '1px solid #eee' }}>
              <img src={selectedChatUser.avatar} style={{ width: 40, height: 40, borderRadius: '50%' }} />
              <div style={{ fontWeight: 600 }}>{selectedChatUser.name}</div>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '12px 0' }}>
              {chatMessages.map(msg => (
                <div 
                  key={msg.id} 
                  style={{
                    display: 'flex',
                    justifyContent: msg.fromUserId === currentUser.id ? 'flex-end' : 'flex-start',
                    marginBottom: 12,
                  }}
                >
                  <div style={{
                    background: msg.fromUserId === currentUser.id ? '#0095f6' : '#efefef',
                    color: msg.fromUserId === currentUser.id ? 'white' : '#000',
                    padding: '8px 12px',
                    borderRadius: 18,
                    maxWidth: '80%',
                    fontSize: 14,
                  }}>
                    {msg.text}
                    <div style={{ fontSize: 10, opacity: 0.7, marginTop: 4 }}>
                      {new Date(msg.time).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ display: 'flex', gap: 8, paddingTop: 12, borderTop: '1px solid #eee' }}>
              <input 
                type="text" 
                placeholder="Type a message..." 
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                style={{ flex: 1, padding: 12, borderRadius: 24, border: '1px solid #ddd' }}
              />
              <button onClick={handleSendMessage} style={{ background: '#0095f6', color: 'white', border: 'none', borderRadius: 24, padding: '0 20px', cursor: 'pointer' }}>
                Send
              </button>
            </div>
          </>
        )}
        
        <button onClick={onClose} style={{ marginTop: 12, padding: 10, background: '#eee', border: 'none', borderRadius: 8, cursor: 'pointer' }}>
          Close
        </button>
      </div>
    </div>
  );
};

export default MessagesModal;