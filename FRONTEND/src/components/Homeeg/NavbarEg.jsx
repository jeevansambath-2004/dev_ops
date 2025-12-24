import './navbareg.css'
import logo from "./logo.png"
import { NavLink, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'

const NavbarEg = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      if (token) {
        try {
          const response = await axios.get('http://localhost:5000/api/auth/verify', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          
          if (response.data.success) {
            setUser(response.data.user);
          }
        } catch (error) {
          console.error('Token verification failed:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
        }
      } else if (userData) {
        setUser(JSON.parse(userData));
      }
    };

    verifyToken();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };
    return (

        <div className="eg-navbar" >
            <div className="eg-logo">
                <NavLink to={'/'}>
                    <img src={logo} alt="logo" />
                </NavLink>
            </div>

            <div className="eg-nav-items ">
                <button className='eg-nav-btn'>
                    <NavLink to={'/'}
                        style={({ isActive }) => ({
                            color: isActive ? "#3EDD84" : "white",
                        })}
                        className='eg-nav-items-link'
                    > Home</NavLink>
                </button>
                <button className='eg-nav-btn'>
                    <NavLink to={'/explore'}
                        style={({ isActive }) => ({
                            color: isActive ? "#3EDD84" : "white",
                        })}
                        className='eg-nav-items-link'
                    > Explore</NavLink>
                </button>
                <button className='eg-nav-btn'>
                    <NavLink to={'/about'}
                        style={({ isActive }) => ({
                            color: isActive ? "#3EDD84" : "white",
                        })}
                        className='eg-nav-items-link'
                    > About Us</NavLink>
                </button>
                <button className='eg-nav-btn'>
                    <NavLink to={'/contact'}
                        style={({ isActive }) => ({
                            color: isActive ? "#3EDD84" : "white",
                        })}
                        className='eg-nav-items-link'
                    > Contact Us</NavLink>
                </button>
            </div>

            <div className="eg-nav-buttons">
                {user ? (
                    <>
                        <NavLink to='/cart' className="eg-nav-cart">
                            🛒 Cart
                        </NavLink>
                        <span className="eg-nav-user-name">{user.fullName || user.email}</span>
                        <button className="eg-nav-logout" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <NavLink to='/login' className="eg-nav-login">Login</NavLink>
                        <NavLink to='/signup' className="eg-nav-signup">Sign Up</NavLink>
                    </>
                )}
            </div>

            <div className="get-started-btn">
                <NavLink to={'/explore'}>
                    <button className="button-28" role="button">Explore</button>
                </NavLink>
            </div>
        </div>
    )
}

export default NavbarEg;