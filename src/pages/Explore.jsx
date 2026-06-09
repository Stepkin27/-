import { useState } from 'react';
import { useApp } from '../context/AppContext';

const Explore = () => {
  const { posts } = useApp();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('For you');
  
  const categories = ['For you', 'Travel', 'Architecture', 'Interior', 'Fashion', 'FC'];
  
  const trending = [
    { name: 'Japandi Living', posts: '124 posts' },
    { name: 'Sustainable Design', posts: '98 posts' },
    { name: 'AI Art Gallery', posts: '87 posts' },
    { name: 'Minimal Interiors', posts: '76 posts' },
    { name: 'Timeless Fashion', posts: '65 posts' },
    { name: 'Wanderlust Escapes', posts: '54 posts' },
  ];

  const collections = [
    { name: 'Minimal Interiors', count: '98 posts' },
    { name: 'Timeless Fashion', count: '87 posts' },
  ];

  const filterOptions = ['All', 'Photos', 'Videos', 'People', 'Places', 'Boards'];

  const filteredPosts = posts.filter(post => 
    post.userName.toLowerCase().includes(search.toLowerCase()) ||
    (post.caption && post.caption.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ paddingBottom: 20 }}>
      {/* Поиск */}
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Search for ideas, people, places..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ borderRadius: 30, padding: '12px 16px', width: '100%', border: '1px solid #e0e0e0', fontSize: 16 }}
        />
      </div>

      {/* Категории (For you, Travel, Architecture...) */}
      <div style={{ display: 'flex', gap: 16, overflowX: 'auto', padding: '12px 16px', borderBottom: '1px solid #eee' }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveTab(cat)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 16,
              fontWeight: activeTab === cat ? 600 : 400,
              color: activeTab === cat ? '#000' : '#666',
              paddingBottom: 8,
              borderBottom: activeTab === cat ? '2px solid #000' : 'none',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {search ? (
        // Результаты поиска
        <>
          <h3 style={{ padding: '16px 16px 0', fontSize: 18 }}>Results ({filteredPosts.length})</h3>
          <div style={{ padding: 16 }}>
            {filteredPosts.map(post => (
              <div key={post.id} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <img src={post.userAvatar} style={{ width: 50, height: 50, borderRadius: '50%' }} />
                <div>
                  <div style={{ fontWeight: 600 }}>{post.userName}</div>
                  <div style={{ fontSize: 12, color: '#666' }}>{post.caption?.substring(0, 50)}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Trending now */}
          <div style={{ padding: '16px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 18 }}>Trending now</h3>
            <button style={{ background: 'none', border: 'none', color: '#0095f6', cursor: 'pointer' }}>See all</button>
          </div>
          
          <div style={{ padding: '0 16px' }}>
            {trending.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #eee' }}>
                <span style={{ fontWeight: 500 }}>{item.name}</span>
                <span style={{ color: '#999', fontSize: 12 }}>{item.posts}</span>
              </div>
            ))}
          </div>

          {/* Curated collections */}
          <div style={{ padding: '16px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
            <h3 style={{ fontSize: 18 }}>Curated collections</h3>
            <button style={{ background: 'none', border: 'none', color: '#0095f6', cursor: 'pointer' }}>See all</button>
          </div>
          
          <div style={{ padding: '0 16px' }}>
            {collections.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #eee' }}>
                <span style={{ fontWeight: 500 }}>{item.name}</span>
                <span style={{ color: '#999', fontSize: 12 }}>{item.count}</span>
              </div>
            ))}
          </div>

          {/* Фильтры (All, Photos, Videos, People, Places, Boards) */}
          <div style={{ display: 'flex', gap: 20, overflowX: 'auto', padding: '16px', borderTop: '1px solid #eee', marginTop: 16 }}>
            {filterOptions.map(opt => (
              <button key={opt} style={{ background: 'none', border: 'none', fontSize: 14, color: '#666', cursor: 'pointer' }}>
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Explore;