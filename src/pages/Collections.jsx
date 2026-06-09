import { useState } from 'react';
import { useApp } from '../context/AppContext';

const Collections = () => {
  const { posts } = useApp();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All collections');
  
  const tabs = ['All collections', 'Boards', 'Saved posts', 'Archived'];
  
  const savedPosts = posts.filter(p => p.saved);
  
  const collectionsData = [
    { name: 'Interior Design', count: '48 pins', icon: '📌', extra: '' },
    { name: 'Wanderlust', count: '36 pins', icon: '✈️', extra: '' },
    { name: 'Fashion Inspiration', count: '28 pins', icon: '👗', extra: '+8' },
    { name: 'Photography', count: '72 posts', icon: '📷', extra: '+24' },
    { name: 'Workspace Goals', count: '31 pins', icon: '💼', extra: '+15' },
    { name: 'Recipes to Try', count: '19 posts', icon: '🍳', extra: '+9' },
  ];

  const filteredCollections = collectionsData.filter(col =>
    col.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Заголовок */}
      <h2 style={{ padding: '20px 16px 0', fontSize: 24 }}>Collections</h2>
      
      {/* Поиск коллекций */}
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Search collections" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ borderRadius: 30, padding: '10px 16px', width: '100%', border: '1px solid #e0e0e0', fontSize: 14 }}
        />
      </div>

      {/* Табы (All collections, Boards, Saved posts, Archived) */}
      <div style={{ display: 'flex', gap: 20, padding: '0 16px', borderBottom: '1px solid #eee' }}>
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
              paddingBottom: 12,
              borderBottom: activeTab === tab ? '2px solid #000' : 'none',
              cursor: 'pointer'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Количество коллекций */}
      <div style={{ padding: '16px', borderBottom: '1px solid #eee' }}>
        <span style={{ fontWeight: 600 }}>{filteredCollections.length} collections</span>
        <span style={{ color: '#666', marginLeft: 8 }}>Newest</span>
      </div>

      {/* Список коллекций */}
      <div>
        {filteredCollections.map((col, i) => (
          <div key={i} className="collection-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 32 }}>{col.icon}</span>
              <div>
                <div style={{ fontWeight: 600 }}>{col.name}</div>
                <div style={{ fontSize: 12, color: '#666' }}>{col.count}</div>
              </div>
            </div>
            {col.extra && <span style={{ color: '#0095f6', fontSize: 14 }}>{col.extra}</span>}
          </div>
        ))}
      </div>

      {/* Saved posts preview */}
      {activeTab === 'Saved posts' && savedPosts.length > 0 && (
        <div style={{ padding: 16 }}>
          <h3 style={{ fontSize: 16, marginBottom: 12 }}>Saved posts ({savedPosts.length})</h3>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
            {savedPosts.map(post => (
              <img key={post.id} src={post.image} style={{ width: 100, height: 100, borderRadius: 12, objectFit: 'cover' }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Collections;