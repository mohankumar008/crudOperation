import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <span className="navbar-brand-mark">WolfCore.Tech</span>
        </NavLink>
        <div className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/registration" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>
            Registration
          </NavLink>
          <NavLink to="/database" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>
            Database
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
