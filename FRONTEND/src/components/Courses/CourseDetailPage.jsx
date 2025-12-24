import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavbarEg from '../Homeeg/NavbarEg';
import './CourseDetailPage.css';

const CourseDetailPage = () => {
  const [isEnrolled, setIsEnrolled] = useState(false);
  const navigate = useNavigate();

  const course = {
    id: 'ai-for-everyone',
    title: 'AI For Everyone',
    subtitle: 'AI Literacy Course for Everyone',
    description: 'AI is no longer exclusive to engineers—it\'s now fundamental literacy for professionals. This course is designed for those who want to learn the basics of AI and organizations looking to incorporate AI into their operations.',
    fullDescription: 'Artificial Intelligence has become an integral part of our society. Whether you\'re interested in career advancement, personal development, or understanding the world around you, AI knowledge is essential. This comprehensive course breaks down complex AI concepts into easy-to-understand modules, making it accessible to everyone regardless of their technical background.',
    instructor: 'AI Education Team',
    rating: 4.8,
    reviews: 2450,
    students: 15680,
    duration: '6 weeks',
    level: 'Beginner',
    language: 'English',
    price: '$49.99',
    image: 'https://via.placeholder.com/600x400?text=AI+For+Everyone',
    platform: 'CourseConnect',
    
    modules: [
      {
        title: 'Introduction to AI',
        lessons: 5,
        topics: ['What is AI?', 'AI in Daily Life', 'History of AI', 'AI vs Machine Learning', 'Getting Started']
      },
      {
        title: 'Fundamentals of Machine Learning',
        lessons: 7,
        topics: ['Supervised Learning', 'Unsupervised Learning', 'Data Preparation', 'Training Models', 'Evaluation Metrics', 'Overfitting', 'Practical Examples']
      },
      {
        title: 'Deep Learning Basics',
        lessons: 6,
        topics: ['Neural Networks', 'How Neural Networks Work', 'Convolutional Networks', 'Recurrent Networks', 'Optimization', 'Hands-on Project']
      },
      {
        title: 'AI Applications & Ethics',
        lessons: 5,
        topics: ['Real-world Applications', 'Computer Vision', 'Natural Language Processing', 'Ethics in AI', 'Career Paths']
      }
    ],

    learningOutcomes: [
      'Understand core AI and machine learning concepts',
      'Learn how AI is transforming industries',
      'Build foundational skills in data science',
      'Explore ethical considerations in AI development',
      'Apply AI knowledge to real-world problems',
      'Develop a career path in AI/ML field'
    ],

    requirements: [
      'Basic knowledge of math (high school level)',
      'Programming basics helpful but not required',
      'Curiosity and willingness to learn',
      'Computer with internet connection',
      'Time commitment: 5-7 hours per week'
    ]
  };

  const handleEnroll = () => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
      return;
    }
    setIsEnrolled(true);
  };

  return (
    <div className="course-detail-wrapper">
      <NavbarEg />
      
      <div className="course-detail-container">
        {/* Hero Section */}
        <div className="course-hero">
          <div className="hero-content">
            <div className="breadcrumb">
              <span onClick={() => navigate('/explore')} style={{ cursor: 'pointer' }}>Courses</span>
              <span> / </span>
              <span>{course.title}</span>
            </div>
            <h1>{course.title}</h1>
            <p className="subtitle">{course.subtitle}</p>
            <p className="course-description">{course.description}</p>
            
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-value">{course.rating}</span>
                <span className="stat-label">Rating (⭐)</span>
              </div>
              <div className="stat">
                <span className="stat-value">{course.reviews.toLocaleString()}</span>
                <span className="stat-label">Reviews</span>
              </div>
              <div className="stat">
                <span className="stat-value">{course.students.toLocaleString()}</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="stat">
                <span className="stat-value">{course.duration}</span>
                <span className="stat-label">Duration</span>
              </div>
            </div>

            <div className="hero-actions">
              <button 
                className={`enroll-btn ${isEnrolled ? 'enrolled' : ''}`}
                onClick={handleEnroll}
              >
                {isEnrolled ? '✓ Enrolled' : 'Enroll Now'}
              </button>
              <button className="wishlist-btn">♡ Add to Wishlist</button>
            </div>
          </div>

          <div className="hero-image">
            <img src={course.image} alt={course.title} />
            <div className="price-badge">{course.price}</div>
          </div>
        </div>

        {/* Course Info Cards */}
        <div className="course-info-grid">
          <div className="info-card">
            <div className="info-icon">📚</div>
            <h3>Level</h3>
            <p>{course.level}</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🌍</div>
            <h3>Language</h3>
            <p>{course.language}</p>
          </div>
          <div className="info-card">
            <div className="info-icon">👨‍🏫</div>
            <h3>Instructor</h3>
            <p>{course.instructor}</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🏢</div>
            <h3>Platform</h3>
            <p>{course.platform}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="course-content">
          {/* Overview Section */}
          <section className="section overview-section">
            <h2>Course Overview</h2>
            <p>{course.fullDescription}</p>
          </section>

          {/* Learning Outcomes */}
          <section className="section">
            <h2>What You'll Learn</h2>
            <div className="outcomes-grid">
              {course.learningOutcomes.map((outcome, index) => (
                <div key={index} className="outcome-item">
                  <span className="outcome-icon">✓</span>
                  <p>{outcome}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Course Modules */}
          <section className="section">
            <h2>Course Modules</h2>
            <div className="modules-container">
              {course.modules.map((module, index) => (
                <div key={index} className="module-card">
                  <div className="module-header">
                    <h3>Module {index + 1}: {module.title}</h3>
                    <span className="lesson-count">{module.lessons} lessons</span>
                  </div>
                  <div className="module-topics">
                    {module.topics.map((topic, idx) => (
                      <div key={idx} className="topic-item">
                        <span className="topic-number">{idx + 1}</span>
                        <span className="topic-name">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Requirements */}
          <section className="section">
            <h2>Requirements</h2>
            <ul className="requirements-list">
              {course.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </section>

          {/* Enroll CTA */}
          <section className="section cta-section">
            <div className="cta-box">
              <h2>Ready to start learning?</h2>
              <p>Join thousands of students already learning AI and transform your career</p>
              <button 
                className="cta-button"
                onClick={handleEnroll}
              >
                {isEnrolled ? '✓ Already Enrolled' : 'Enroll Now - ' + course.price}
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="course-footer">
        <p>&copy; 2025 CourseConnect. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default CourseDetailPage;
