import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Profile = () => {
  const { 
    currentUser, 
    posts, 
    users, 
    followUser, 
    setViewingProfile,
    getUserPosts,
    collections 
  } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Portfolio');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const tabs = ['Portfolio', 'Pins', 'Collections'];
  const categories = ['All', 'Photos', 'Videos', 'Recent'];
  
  // Если профиль не загружен
  if (!currentUser) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Loading profile...</p>
      </div>
    );
  }
  
  // Посты пользователя
  const userPosts = getUserPosts(currentUser.id);
  const savedPosts = posts.filter(p => p.saved);
  
  // Фильтрация постов
  const getFilteredPosts = () => {
    let filtered = userPosts;
    if (activeTab === 'Pins') {
      filtered = savedPosts;
    }
    if (selectedCategory === 'Photos') {
      filtered = filtered.filter(p => p.mediaType === 'image' || !p.mediaType);
    } else if (selectedCategory === 'Videos') {
      filtered = filtered.filter(p => p.mediaType === 'video');
    }
    return filtered;
  };
  
  const displayedPosts = getFilteredPosts();
  
  // Коллекции пользователя
  const userCollections = collections.filter(c => c.userId === currentUser.id);

  // Функция для открытия профиля другого пользователя
  const handleUserClick = (userId) => {
    const user = users.find(u => u.id === userId);
    if (user && user.id !== currentUser.id) {
      setViewingProfile(user);
    }
  };

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Шапка профиля */}
      <div style={{ 
        padding: '16px 16px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        background: 'white',
        zIndex: 10,
        borderBottom: '1px solid #eee'
      }}>
        <button 
          onClick={() => navigate('/')} 
          style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer' }}
        >
          ←
        </button>
        <span style={{ fontSize: 18, fontWeight: 600 }}>{currentUser.name}</span>
        <button 
          onClick={() => navigate('/edit-profile')}
          style={{ background: 'none', border: 'none', fontSize: 16, color: '#0095f6', cursor: 'pointer' }}
        >
          Edit
        </button>
      </div>

      {/* Аватар и статистика */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '20px 16px' }}>
        <img 
          src={currentUser.avatar} 
          alt="profile" 
          style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover' }}
        />
        <div style={{ display: 'flex', gap: 24, flex: 1 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{userPosts.length}</div>
            <div style={{ fontSize: 12, color: '#666' }}>Posts</div>
          </div>
          <div style={{ textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{(currentUser.followers || 0).toLocaleString()}</div>
            <div style={{ fontSize: 12, color: '#666' }}>Followers</div>
          </div>
          <div style={{ textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{(currentUser.following || 0).toLocaleString()}</div>
            <div style={{ fontSize: 12, color: '#666' }}>Following</div>
          </div>
        </div>
      </div>

      {/* Информация о пользователе */}
      <div style={{ padding: '0 16px' }}>
        <p style={{ fontWeight: 600 }}>{currentUser.name}</p>
        <p style={{ color: '#666', fontSize: 13 }}>{currentUser.username || `@${currentUser.name.toLowerCase().replace(' ', '')}`}</p>
        <p style={{ margin: '8px 0', fontSize: 14, lineHeight: 1.4 }}>{currentUser.bio}</p>
        <p style={{ color: '#666', fontSize: 13 }}>📍 {currentUser.location}</p>
        <p style={{ color: '#0095f6', fontSize: 13, marginTop: 4 }}>{currentUser.email}</p>
      </div>

      {/* Кнопка Follow (для других профилей) */}
      {currentUser.id !== 'currentUser' && (
        <button 
          onClick={() => followUser(currentUser.id)}
          style={{
            margin: '16px',
            width: 'calc(100% - 32px)',
            padding: 10,
            background: currentUser.isFollowing ? '#efefef' : '#0095f6',
            color: currentUser.isFollowing ? '#000' : 'white',
            border: 'none',
            borderRadius: 8,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          {currentUser.isFollowing ? 'Following' : 'Follow'}
        </button>
      )}

      {/* Кнопки категорий (New, Travel, Interiors, Style, Wellness) */}
      <div style={{ 
        display: 'flex', 
        gap: 10, 
        overflowX: 'auto', 
        padding: '0 16px 16px',
        borderBottom: '1px solid #eee'
      }}>
        <button 
          onClick={() => navigate('/create')}
          style={{ 
            background: '#0095f6', 
            color: 'white', 
            border: 'none', 
            borderRadius: 20, 
            padding: '8px 16px', 
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}
        >
          + New
        </button>
        {['Travel', 'Interiors', 'Style', 'Wellness', 'Photography', 'Art'].map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{ 
              background: selectedCategory === cat ? '#0095f6' : '#efefef',
              color: selectedCategory === cat ? 'white' : '#000',
              border: 'none', 
              borderRadius: 20, 
              padding: '8px 16px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Табы (Portfolio, Pins, Collections) */}
      <div style={{ display: 'flex', justifyContent: 'space-around', padding: '12px 16px', borderBottom: '1px solid #eee' }}>
        {tabs.map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 15,
              fontWeight: activeTab === tab ? 600 : 400,
              color: activeTab === tab ? '#000' : '#666',
              paddingBottom: 8,
              borderBottom: activeTab === tab ? '2px solid #000' : 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            {tab === 'Portfolio' && '📱'}
            {tab === 'Pins' && '📌'}
            {tab === 'Collections' && '📁'}
            {tab}
          </button>
        ))}
      </div>

      {/* Фильтры (All, Photos, Videos, Recent) */}
      {activeTab !== 'Collections' && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, padding: '12px 16px' }}>
          {categories.map(filter => (
            <button 
              key={filter}
              onClick={() => setSelectedCategory(filter)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: 13,
                fontWeight: selectedCategory === filter ? 600 : 400,
                color: selectedCategory === filter ? '#0095f6' : '#666',
                borderBottom: selectedCategory === filter ? '2px solid #0095f6' : 'none',
                paddingBottom: 4,
                cursor: 'pointer'
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      )}

      {/* Контент в зависимости от вкладки */}
      {activeTab === 'Collections' ? (
        // Отображение коллекций
        <div style={{ padding: '0 16px' }}>
          {userCollections.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📁</div>
              <p>No collections yet</p>
              <button 
                onClick={() => navigate('/create')}
                style={{ marginTop: 12, padding: '8px 16px', background: '#0095f6', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer' }}
              >
                Create your first collection
              </button>
            </div>
          ) : (
            userCollections.map(collection => (
              <div 
                key={collection.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: 16,
                  borderBottom: '1px solid #eee',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 32 }}>{collection.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{collection.name}</div>
                    <div style={{ fontSize: 12, color: '#666' }}>{collection.posts.length} items</div>
                  </div>
                </div>
                <span style={{ color: '#0095f6' }}>›</span>
              </div>
            ))
          )}
        </div>
      ) : (
        // Сетка постов
        <>
          {displayedPosts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 60, color: '#666' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>
                {activeTab === 'Pins' ? '🔖' : '📸'}
              </div>
              <p>{activeTab === 'Pins' ? 'No saved posts yet' : 'No posts yet'}</p>
              {activeTab !== 'Pins' && (
                <button 
                  onClick={() => navigate('/create')}
                  style={{ marginTop: 12, padding: '8px 16px', background: '#0095f6', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer' }}
                >
                  Create your first post
                </button>
              )}
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)', 
              gap: 2,
              backgroundColor: '#fff'
            }}>
              {displayedPosts.map((post, index) => (
                <div 
                  key={post.id || index} 
                  style={{ 
                    position: 'relative',
                    aspectRatio: '1/1',
                    cursor: 'pointer',
                    overflow: 'hidden'
                  }}
                  onClick={() => window.open(post.mediaUrl || post.image, '_blank')}
                >
                  {post.mediaType === 'video' ? (
                    <video 
                      src={post.mediaUrl || post.image} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <img 
                      src={post.mediaUrl || post.image} 
                      alt="" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  )}
                  {/* Бейдж для видео */}
                  {post.mediaType === 'video' && (
                    <span style={{ 
                      position: 'absolute', 
                      bottom: 8, 
                      right: 8, 
                      background: 'rgba(0,0,0,0.6)',
                      color: 'white',
                      fontSize: 12,
                      padding: '4px 8px',
                      borderRadius: 4
                    }}>
                      ▶️
                    </span>
                  )}
                  {/* Количество лайков */}
                  {post.likes > 0 && (
                    <span style={{ 
                      position: 'absolute', 
                      top: 8, 
                      right: 8, 
                      background: 'rgba(0,0,0,0.6)',
                      color: 'white',
                      fontSize: 12,
                      padding: '4px 8px',
                      borderRadius: 20,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4
                    }}>
                      ❤️ {post.likes}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Кнопки снизу (Focus, Create, Elevate) */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-around', 
        padding: '16px 20px',
        borderTop: '1px solid #eee',
        marginTop: 20,
        background: 'white'
      }}>
        <button 
          onClick={() => setSelectedCategory('Focus')}
          style={{ background: 'none', border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
        >
          Focus
        </button>
        <button 
          onClick={() => navigate('/create')}
          style={{ background: 'none', border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
        >
          Create
        </button>
        <button 
          onClick={() => setSelectedCategory('Elevate')}
          style={{ background: 'none', border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
        >
          Elevate
        </button>
      </div>
    </div>
  );
};

export default Profile;