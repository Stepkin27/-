import { Routes, Route } from 'react-router-dom'
import { useApp } from './context/AppContext'
import BottomNav from './components/BottomNav'
import ThemeToggle from './components/ThemeToggle'
import NotificationBell from './components/NotificationBell'
import MessageIcon from './components/MessageIcon'
import StoryViewer from './components/StoryViewer'
import CommentModal from './components/CommentModal'
import NotificationsModal from './components/NotificationsModal'
import MessagesModal from './components/MessagesModal'
import UserProfileModal from './components/UserProfileModal'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Create from './pages/Create'
import Collections from './pages/Collections'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'

<div className="app-header">
  <h1 className="logo">Nivo</h1>
  <div style={{ display: 'flex', gap: 12 }}>
    <NotificationBell />
    <MessageIcon />
    <ThemeToggle />
  </div>
</div>

function AppContent() {
  const { 
    darkMode, 
    currentStoryIndex, 
    setCurrentStoryIndex, 
    currentPost, 
    showComments, 
    setShowComments,
    showNotifications,
    setShowNotifications,
    showMessages,
    setShowMessages,
    viewingProfile,
    setViewingProfile,
  } = useApp()

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '12px 16px',
        position: 'sticky', 
        top: 0, 
        background: darkMode ? '#121212' : 'white',
        backdropFilter: 'blur(10px)',
        zIndex: 100,
        borderBottom: `1px solid ${darkMode ? '#2a2a3a' : '#eee'}`
      }}>
        <h1 style={{ 
          fontSize: 24, 
          margin: 0,
          background: 'linear-gradient(135deg, #e4405f, #f77737)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          fontWeight: 800
        }}>
          Nivo
        </h1>
        <div style={{ display: 'flex', gap: 16 }}>
          <NotificationBell />
          <MessageIcon />
          <ThemeToggle />
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/create" element={<Create />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
      </Routes>

      <BottomNav />

      {currentStoryIndex !== null && <StoryViewer onClose={() => setCurrentStoryIndex(null)} />}
      {showComments && currentPost && <CommentModal onClose={() => setShowComments(false)} />}
      {showNotifications && <NotificationsModal onClose={() => setShowNotifications(false)} />}
      {showMessages && <MessagesModal onClose={() => setShowMessages(false)} />}
      {viewingProfile && <UserProfileModal user={viewingProfile} onClose={() => setViewingProfile(null)} />}
    </div>
  )
}

export default AppContent