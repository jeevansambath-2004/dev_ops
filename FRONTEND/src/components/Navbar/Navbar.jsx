import React, { useState, useEffect } from 'react'
import "./Navbar.css"
import logo from "../Homepage/Images/logo.png"
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <div>
      <div className="nav">
        <div className="nav-logo">
          <NavLink to='/'>
            <img src={logo} alt="logo" />
          </NavLink>
        </div>
        <ul>
          <li> <NavLink to={'/'} style={({ isActive }) => ({ color: isActive ? '#3EDD84' : '#fff', })}>Home</NavLink></li>
          <li><NavLink to={'/explore'} style={({ isActive }) => ({ color: isActive ? '#3EDD84' : '#fff', })}>Explore </NavLink> </li>
          <li><NavLink to={'/about'} style={({ isActive }) => ({ color: isActive ? '#3EDD84' : '#fff', })}>About Us</NavLink> </li>
          <li><NavLink to={'/contact'} style={({ isActive }) => ({ color: isActive ? '#3EDD84' : '#fff', })}> Contact</NavLink> </li>
        </ul>
        <div className="nav-buttons">
          {user ? (
            <>
              <span className="nav-user-name">{user.fullName || user.email}</span>
              <button className="nav-logout" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to='/login' className="nav-login">Login</NavLink>
              <NavLink to='/signup' className="nav-signup">Sign Up</NavLink>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Navbar;