import { useApp } from '../context/AppContext';
import Post from '../components/Post';

const Home = () => {
  const { posts, stories, setCurrentStoryIndex } = useApp();
  
  const storyUsers = ['Olivia Rhye', 'Liam Carter', 'Noah Bennett', 'Emma Green', 'Sophia'];

  return (
    <div>
      {/* Истории как на референсе */}
      <div className="stories-container">
        {stories.map((story, idx) => (
          <div key={story.id} className={`story ${story.seen ? 'seen' : ''}`} onClick={() => setCurrentStoryIndex(idx)}>
            <img src={story.avatar} alt={story.userName} className="story-avatar" />
            <span style={{ fontSize: 12 }}>{story.userName}</span>
          </div>
        ))}
      </div>

      {/* Посты */}
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
};

export default Home;