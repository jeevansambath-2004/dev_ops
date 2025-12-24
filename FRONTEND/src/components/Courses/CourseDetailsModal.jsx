import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavbarEg from '../Homeeg/NavbarEg';
import './CourseDetailsModal.css';

const CourseDetailsModal = () => {
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const selected = localStorage.getItem('selectedCourse');
    if (selected) {
      setCourse(JSON.parse(selected));
    }
  }, []);

  if (!course) {
    return (
      <div className="modal-wrapper">
        <NavbarEg />
        <div className="loading">Loading...</div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
      return;
    }

    const cart = localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [];
    const exists = cart.find(item => item.id === course.id);
    
    if (!exists) {
      cart.push(course);
      localStorage.setItem('cart', JSON.stringify(cart));
    }
    
    navigate('/cart');
  };

  const handleStartCourse = () => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
      return;
    }

    navigate(`/course-learning/${course.id}`);
  };

  return (
    <div className="modal-wrapper">
      <NavbarEg />
      
      <div className="modal-overlay" onClick={() => navigate('/explore')}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => navigate('/explore')}>✕</button>

          <div className="modal-body">
            <div className="modal-image">
              <img src={course.image} alt={course.title} />
            </div>

            <div className="modal-info">
              <h2>{course.title}</h2>
              
              <div className="course-meta">
                <div className="meta-item">
                  <span className="meta-label">Platform:</span>
                  <span className="meta-value">{course.platform}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Price:</span>
                  <span className="meta-value price">${course.price}</span>
                </div>
              </div>

              <div className="course-description">
                <h3>About this course</h3>
                <p>{course.description}</p>
              </div>

              <div className="course-highlights">
                <h3>What you'll get</h3>
                <ul>
                  <li>✓ Access to all course materials</li>
                  <li>✓ 4 comprehensive chapters</li>
                  <li>✓ 16 detailed lessons</li>
                  <li>✓ Completion certificate</li>
                  <li>✓ Lifetime access</li>
                  <li>✓ Mobile compatible</li>
                </ul>
              </div>

              <div className="modal-actions">
                <button onClick={handleAddToCart} className="btn btn-primary">
                  Add to Cart
                </button>
                <button onClick={handleStartCourse} className="btn btn-secondary">
                  Start Learning
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsModal;
