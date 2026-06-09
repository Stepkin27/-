import { NavLink } from 'react-router-dom';

const BottomNav = () => {
  return (
    <div className="bottom-nav">
      <NavLink to="/">🏠</NavLink>
      <NavLink to="/explore">🔍</NavLink>
      <NavLink to="/create">➕</NavLink>
      <NavLink to="/collections">📁</NavLink>
      <NavLink to="/profile">👤</NavLink>
    </div>
  );
};

export default BottomNav;