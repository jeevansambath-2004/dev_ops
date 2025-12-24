import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavbarEg from '../Homeeg/NavbarEg';
import './Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
      return;
    }

    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, [navigate]);

  const removeFromCart = (courseId) => {
    const updated = cartItems.filter(item => item.id !== courseId);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const checkout = () => {
    localStorage.setItem('enrolledCourses', JSON.stringify(cartItems));
    setEnrolledCourses(cartItems);
    setShowCheckoutSuccess(true);
    localStorage.removeItem('cart');
    setCartItems([]);
  };

  const startLearning = (courseId) => {
    navigate(`/course-learning/${courseId}`);
  };

  const total = cartItems.reduce((sum, item) => sum + parseFloat(item.price || 0), 0);

  return (
    <div className="cart-wrapper">
      <NavbarEg />

      {showCheckoutSuccess ? (
        <div className="checkout-success-overlay">
          <div className="checkout-success-modal">
            <div className="success-icon">✓</div>
            <h2>Checkout Successful!</h2>
            <p>Your courses have been added to your account. Ready to start learning?</p>
            
            <div className="enrolled-courses-preview">
              {enrolledCourses.map((course, index) => (
                <div key={index} className="enrolled-course-card">
                  <img src={course.image} alt={course.title} />
                  <div className="course-info">
                    <h3>{course.title}</h3>
                    <p>{course.platform}</p>
                  </div>
                  <button 
                    onClick={() => startLearning(course.id)}
                    className="start-learning-btn"
                  >
                    Start Learning →
                  </button>
                </div>
              ))}
            </div>

            <div className="success-actions">
              <button 
                onClick={() => navigate('/')}
                className="success-btn secondary"
              >
                Go to Home
              </button>
              <button 
                onClick={() => navigate('/explore')}
                className="success-btn primary"
              >
                Explore More Courses
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="cart-container">
          <h1>Shopping Cart</h1>
          
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
              <button onClick={() => navigate('/explore')} className="continue-btn">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="cart-content">
              <div className="cart-items">
                {cartItems.map((item, index) => (
                  <div key={index} className="cart-item">
                    <div className="item-info">
                      <h3>{item.title}</h3>
                      <p className="item-price">${item.price}</p>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax:</span>
                  <span>${(total * 0.1).toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${(total * 1.1).toFixed(2)}</span>
                </div>
                
                <button onClick={checkout} className="checkout-btn">
                  Checkout & Enroll
                </button>
                <button 
                  onClick={() => navigate('/explore')}
                  className="continue-shopping-btn"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Cart;
