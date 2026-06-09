import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

// Вспомогательная функция для аватарок
const getAvatar = (name, bg) => 
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&bold=true&size=100`;

// Начальные пользователи
const initialUsers = [
  { id: 'currentUser', name: 'Evelyn Harper', username: '@evelyn', bio: 'Digital creator & visual storyteller.', email: 'hello@evelynharper.com', location: 'London, UK', avatar: getAvatar('Evelyn Harper', 'E4405F'), postsCount: 3, followers: 24800, following: 1200 },
  { id: 'user1', name: 'Olivia Rhye', username: '@olivia', avatar: getAvatar('Olivia Rhye', '0D8ABC'), followers: 15200, following: 890, isFollowing: false },
  { id: 'user2', name: 'Liam Carter', username: '@liam', avatar: getAvatar('Liam Carter', '2E8B57'), followers: 8900, following: 450, isFollowing: true },
  { id: 'user3', name: 'Noah Bennett', username: '@noah', avatar: getAvatar('Noah Bennett', 'FFA500'), followers: 12300, following: 670, isFollowing: false },
  { id: 'user4', name: 'Emma Green', username: '@emma', avatar: getAvatar('Emma Green', '9B59B6'), followers: 7600, following: 340, isFollowing: false },
  { id: 'user5', name: 'Sophia', username: '@sophia', avatar: getAvatar('Sophia', '1ABC9C'), followers: 9800, following: 520, isFollowing: false },
];

// Начальные посты
const initialPosts = [
  { id: '1', userId: 'user1', userName: 'Olivia Rhye', userAvatar: getAvatar('Olivia Rhye', '0D8ABC'), mediaUrl: 'https://picsum.photos/id/104/400/400', mediaType: 'image', caption: 'Summer in Santorini ☀️', time: new Date().toISOString(), likes: 142, liked: false, saved: false, comments: [{ id: 'c1', userName: 'Emma Green', text: 'Beautiful!', time: new Date() }], category: 'Travel' },
  { id: '2', userId: 'user2', userName: 'Liam Carter', userAvatar: getAvatar('Liam Carter', '2E8B57'), mediaUrl: 'https://picsum.photos/id/106/400/400', mediaType: 'image', caption: 'Dreamy Bathroom Inspo 🛁', time: new Date().toISOString(), likes: 89, liked: false, saved: true, comments: [], category: 'Interior' },
  { id: '3', userId: 'user3', userName: 'Noah Bennett', userAvatar: getAvatar('Noah Bennett', 'FFA500'), mediaUrl: 'https://picsum.photos/id/20/400/400', mediaType: 'image', caption: 'Forest Knit Sweater 🧶 $129', time: new Date().toISOString(), likes: 312, liked: false, saved: false, comments: [{ id: 'c2', userName: 'Sophia', text: 'Where can I buy this?', time: new Date() }], category: 'Fashion' },
  { id: '4', userId: 'currentUser', userName: 'Evelyn Harper', userAvatar: getAvatar('Evelyn Harper', 'E4405F'), mediaUrl: 'https://picsum.photos/id/101/400/400', mediaType: 'image', caption: 'My latest work ✨', time: new Date().toISOString(), likes: 45, liked: false, saved: false, comments: [], category: 'Photography' },
];

// Начальные истории
const initialStories = [
  { id: 's1', userId: 'user1', userName: 'Olivia', avatar: getAvatar('Olivia', '0D8ABC'), image: 'https://picsum.photos/id/100/400/400', seen: false },
  { id: 's2', userId: 'user2', userName: 'Liam', avatar: getAvatar('Liam', '2E8B57'), image: 'https://picsum.photos/id/101/400/400', seen: false },
  { id: 's3', userId: 'user3', userName: 'Noah', avatar: getAvatar('Noah', 'FFA500'), image: 'https://picsum.photos/id/102/400/400', seen: false },
];

const initialCollections = [];
const initialMessages = [];
const initialNotifications = [];

export const AppProvider = ({ children }) => {
  const [users] = useState(initialUsers);
  const [currentUserId] = useState('currentUser');
  const [posts, setPosts] = useState(() => JSON.parse(localStorage.getItem('posts')) || initialPosts);
  const [stories, setStories] = useState(() => JSON.parse(localStorage.getItem('stories')) || initialStories);
  const [collections, setCollections] = useState(() => JSON.parse(localStorage.getItem('collections')) || initialCollections);
  const [messages, setMessages] = useState(() => JSON.parse(localStorage.getItem('messages')) || initialMessages);
  const [notifications, setNotifications] = useState(() => JSON.parse(localStorage.getItem('notifications')) || initialNotifications);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [currentStoryIndex, setCurrentStoryIndex] = useState(null);
  const [currentPost, setCurrentPost] = useState(null);
  const [showComments, setShowComments] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [viewingProfile, setViewingProfile] = useState(null);

  const currentUser = users.find(u => u.id === currentUserId);

  useEffect(() => {
    localStorage.setItem('posts', JSON.stringify(posts));
    localStorage.setItem('stories', JSON.stringify(stories));
    localStorage.setItem('collections', JSON.stringify(collections));
    localStorage.setItem('messages', JSON.stringify(messages));g
    localStorage.setItem('notifications', JSON.stringify(notifications));
    localStorage.setItem('darkMode', darkMode);
  }, [posts, stories, collections, messages, notifications, darkMode]);

  // --- Посты ---
  const likePost = (postId) => {
    setPosts(prev => prev.map(p => 
      p.id === postId ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p
    ));
  };

  const savePost = (postId) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, saved: !p.saved } : p));
  };

  const addComment = (postId, text) => {
    setPosts(prev => prev.map(p => p.id === postId ? {
      ...p,
      comments: [...p.comments, { id: generateId(), userName: currentUser.name, text, time: new Date() }]
    } : p));
  };

  const addPost = (newPost) => {
    const post = {
      id: generateId(),
      userId: currentUserId,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      mediaUrl: newPost.image,
      mediaType: newPost.type || 'image',
      caption: newPost.caption,
      time: new Date().toISOString(),
      likes: 0,
      liked: false,
      saved: false,
      comments: [],
      category: newPost.category || 'General',
    };
    setPosts(prev => [post, ...prev]);
  };

  const deletePost = (postId) => setPosts(prev => prev.filter(p => p.id !== postId));
  const editPost = (postId, newCaption) => setPosts(prev => prev.map(p => p.id === postId ? { ...p, caption: newCaption } : p));

  // --- Истории (только одно объявление!) ---
  const addStory = (imageUrl) => {
    const newStory = {
      id: generateId(),
      userId: currentUserId,
      userName: currentUser.name,
      avatar: currentUser.avatar,
      image: imageUrl,
      seen: false,
      time: new Date(),
    };
    setStories(prev => [newStory, ...prev]);
  };

  const markStorySeen = (storyId) => {
    setStories(prev => prev.map(s => s.id === storyId ? { ...s, seen: true } : s));
  };

  // --- Пользователи и профиль ---
  const followUser = (userId) => {};
  const updateUser = (updates) => {};

  // --- Сообщения ---
  const sendMessage = (toUserId, text) => {
    setMessages(prev => [...prev, { id: generateId(), fromUserId: currentUserId, toUserId, text, time: new Date(), read: false }]);
  };
  const markMessagesRead = (fromUserId) => {
    setMessages(prev => prev.map(m => m.fromUserId === fromUserId && m.toUserId === currentUserId ? { ...m, read: true } : m));
  };

  // --- Уведомления ---
  const markNotificationRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllNotificationsRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  // --- Коллекции ---
  const createCollection = (name) => setCollections(prev => [...prev, { id: generateId(), name, userId: currentUserId, posts: [], icon: '📁' }]);
  const addToCollection = (collectionId, postId) => setCollections(prev => prev.map(c => c.id === collectionId && !c.posts.includes(postId) ? { ...c, posts: [...c.posts, postId] } : c));
  const removeFromCollection = (collectionId, postId) => setCollections(prev => prev.map(c => c.id === collectionId ? { ...c, posts: c.posts.filter(id => id !== postId) } : c));

  // --- Вспомогательные ---
  const getUnreadMessagesCount = () => messages.filter(m => m.toUserId === currentUserId && !m.read).length;
  const getUnreadNotificationsCount = () => notifications.filter(n => !n.read).length;
  const getUserById = (id) => users.find(u => u.id === id);
  const getUserPosts = (userId) => posts.filter(p => p.userId === userId);

  return (
    <AppContext.Provider value={{
      users,
      currentUser,
      posts,
      stories,
      collections,
      messages,
      notifications,
      darkMode,
      currentStoryIndex,
      currentPost,
      showComments,
      showNotifications,
      showMessages,
      selectedChatUser,
      viewingProfile,
      likePost,
      savePost,
      addComment,
      addPost,
      deletePost,
      editPost,
      addStory,           
      markStorySeen,    
      followUser,
      updateUser,
      sendMessage,
      markMessagesRead,
      markNotificationRead,
      markAllNotificationsRead,
      createCollection,
      addToCollection,
      removeFromCollection,
      getUnreadMessagesCount,
      getUnreadNotificationsCount,
      getUserById,
      getUserPosts,
      setDarkMode,
      setCurrentStoryIndex,
      setCurrentPost,
      setShowComments,
      setShowNotifications,
      setShowMessages,
      setSelectedChatUser,
      setViewingProfile,
    }}>
      {children}
    </AppContext.Provider>
  );
};