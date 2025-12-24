import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import NavbarEg from '../Homeeg/NavbarEg';
import './CourseLearning.css';

const CourseLearning = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [currentChapter, setCurrentChapter] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [showCertificate, setShowCertificate] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
      return;
    }

    const saved = localStorage.getItem(`course-${courseId}-progress`);
    if (saved) {
      setCompletedLessons(JSON.parse(saved));
    }
  }, [courseId, navigate]);

  const course = {
    id: courseId || 'default',
    title: 'AI For Everyone',
    chapters: [
      {
        id: 1,
        title: 'Chapter 1: Introduction to AI',
        description: 'Begin your AI journey by understanding the fundamentals of artificial intelligence, its history, and its impact on modern society.',
        lessons: [
          { 
            id: 1, 
            title: 'What is AI?', 
            duration: '15 min',
            content: 'Understand the basic definition of Artificial Intelligence, what it can and cannot do, and common misconceptions about AI. Learn about the different types of AI systems and their applications in the real world.'
          },
          { 
            id: 2, 
            title: 'AI vs Machine Learning', 
            duration: '20 min',
            content: 'Explore the relationship between AI and Machine Learning. Understand how ML is a subset of AI and learn about Deep Learning, the most powerful form of ML today.'
          },
          { 
            id: 3, 
            title: 'History of AI', 
            duration: '25 min',
            content: 'Trace the evolution of AI from its inception in 1956 to modern breakthroughs. Learn about key milestones, influential figures, and how AI has evolved over decades.'
          },
          { 
            id: 4, 
            title: 'Getting Started', 
            duration: '15 min',
            content: 'Set up your environment and learn about the tools you\'ll need. Get introduced to Python, Jupyter Notebooks, and popular AI libraries like TensorFlow and PyTorch.'
          }
        ]
      },
      {
        id: 2,
        title: 'Chapter 2: Machine Learning Fundamentals',
        description: 'Master the core concepts of machine learning including supervised and unsupervised learning, data preparation, and model training.',
        lessons: [
          { 
            id: 5, 
            title: 'Supervised Learning', 
            duration: '25 min',
            content: 'Learn about supervised learning where models learn from labeled data. Explore regression and classification problems with real-world examples and practical applications.'
          },
          { 
            id: 6, 
            title: 'Unsupervised Learning', 
            duration: '20 min',
            content: 'Discover unsupervised learning techniques that work with unlabeled data. Learn about clustering algorithms like K-means and hierarchical clustering for data discovery.'
          },
          { 
            id: 7, 
            title: 'Data Preparation', 
            duration: '30 min',
            content: 'Master the art of preparing data for machine learning. Learn data cleaning, handling missing values, feature scaling, and feature engineering techniques that improve model performance.'
          },
          { 
            id: 8, 
            title: 'Training Models', 
            duration: '25 min',
            content: 'Understand how ML models are trained, how to split data, choose appropriate algorithms, and optimize hyperparameters for better model performance.'
          }
        ]
      },
      {
        id: 3,
        title: 'Chapter 3: Deep Learning Basics',
        description: 'Dive into neural networks and deep learning, the technologies powering modern AI applications like image recognition and natural language processing.',
        lessons: [
          { 
            id: 9, 
            title: 'Neural Networks', 
            duration: '30 min',
            content: 'Understand the biological inspiration behind neural networks. Learn about neurons, layers, activation functions, and how information flows through a network.'
          },
          { 
            id: 10, 
            title: 'How Networks Work', 
            duration: '25 min',
            content: 'Deep dive into forward propagation and backpropagation. Understand the mathematics behind neural networks and how they learn from data through gradient descent.'
          },
          { 
            id: 11, 
            title: 'Convolutional Networks', 
            duration: '35 min',
            content: 'Explore Convolutional Neural Networks (CNNs) designed for image recognition. Learn about convolution operations, pooling, and building powerful computer vision models.'
          },
          { 
            id: 12, 
            title: 'Optimization', 
            duration: '20 min',
            content: 'Master optimization techniques like SGD, Adam, and RMSprop. Learn about learning rates, batch sizes, and regularization methods to improve model training.'
          }
        ]
      },
      {
        id: 4,
        title: 'Chapter 4: AI Applications & Ethics',
        description: 'Explore real-world applications of AI and learn about the ethical considerations and responsibilities in AI development.',
        lessons: [
          { 
            id: 13, 
            title: 'Real-world Applications', 
            duration: '25 min',
            content: 'Discover how AI is transforming industries like healthcare, finance, transportation, and entertainment. Learn about success stories and current industry trends.'
          },
          { 
            id: 14, 
            title: 'Computer Vision', 
            duration: '30 min',
            content: 'Explore Computer Vision applications including image classification, object detection, facial recognition, and medical image analysis. Build practical CV projects.'
          },
          { 
            id: 15, 
            title: 'NLP Basics', 
            duration: '25 min',
            content: 'Introduction to Natural Language Processing (NLP). Learn about text processing, sentiment analysis, machine translation, and building chatbots with NLP.'
          },
          { 
            id: 16, 
            title: 'Ethics in AI', 
            duration: '20 min',
            content: 'Understand the ethical implications of AI. Learn about bias in AI, fairness, transparency, privacy concerns, and responsible AI development practices.'
          }
        ]
      }
    ]
  };

  const markLessonComplete = (lessonId) => {
    const updated = [...completedLessons];
    if (!updated.includes(lessonId)) {
      updated.push(lessonId);
      setCompletedLessons(updated);
      localStorage.setItem(`course-${courseId}-progress`, JSON.stringify(updated));
    }
  };

  const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
  const progressPercent = Math.round((completedLessons.length / totalLessons) * 100);
  const isCompleted = completedLessons.length === totalLessons;

  const downloadCertificate = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = '#3EDD84';
    ctx.lineWidth = 15;
    ctx.strokeRect(15, 15, canvas.width - 30, canvas.height - 30);

    // Text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Certificate of Completion', canvas.width / 2, 150);

    ctx.font = '30px Arial';
    ctx.fillText('This is to certify that', canvas.width / 2, 250);

    ctx.font = 'bold 45px Arial';
    ctx.fillStyle = '#3EDD84';
    ctx.fillText(user.fullName || user.email, canvas.width / 2, 350);

    ctx.fillStyle = 'white';
    ctx.font = '30px Arial';
    ctx.fillText(`has successfully completed the course`, canvas.width / 2, 450);

    ctx.font = 'bold 40px Arial';
    ctx.fillText(course.title, canvas.width / 2, 530);

    ctx.font = '20px Arial';
    ctx.fillText(`Date: ${new Date().toLocaleDateString()}`, canvas.width / 2, 650);

    // Download
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = `${course.title}-Certificate.png`;
    link.click();
  };

  if (isCompleted && !showCertificate) {
    return (
      <div className="learning-wrapper">
        <NavbarEg />
        <div className="completion-container">
          <div className="completion-card">
            <div className="celebration">🎉</div>
            <h1>Congratulations!</h1>
            <p>You have successfully completed {course.title}</p>
            <button onClick={downloadCertificate} className="cert-btn">
              Download Certificate
            </button>
            <button onClick={() => navigate('/explore')} className="back-btn">
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="learning-wrapper">
      <NavbarEg />

      <div className="learning-container">
        <div className="learning-sidebar">
          <div className="course-progress">
            <h3>{course.title}</h3>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <p className="progress-text">{progressPercent}% Complete</p>
          </div>

          <div className="chapters-list">
            {course.chapters.map((chapter, idx) => (
              <div key={chapter.id} className="chapter-item">
                <button 
                  className={`chapter-btn ${currentChapter === idx ? 'active' : ''}`}
                  onClick={() => setCurrentChapter(idx)}
                >
                  {chapter.title}
                </button>
                <div className="lessons-list">
                  {chapter.lessons.map(lesson => (
                    <div 
                      key={lesson.id}
                      className={`lesson-item ${completedLessons.includes(lesson.id) ? 'completed' : ''}`}
                    >
                      <span className="lesson-check">
                        {completedLessons.includes(lesson.id) ? '✓' : '○'}
                      </span>
                      <span>{lesson.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="learning-content">
          <div className="chapter-header">
            <h2>{course.chapters[currentChapter].title}</h2>
            <p className="chapter-description">{course.chapters[currentChapter].description}</p>
          </div>

          <div className="lessons-container">
            {course.chapters[currentChapter].lessons.map(lesson => (
              <div 
                key={lesson.id}
                className={`lesson-card ${completedLessons.includes(lesson.id) ? 'completed' : ''}`}
              >
                <div className="lesson-header">
                  <h3>{lesson.title}</h3>
                  <span className="duration">⏱ {lesson.duration}</span>
                </div>
                <div className="lesson-content">
                  <p>{lesson.content}</p>
                </div>
                <button 
                  className={`complete-btn ${completedLessons.includes(lesson.id) ? 'completed' : ''}`}
                  onClick={() => markLessonComplete(lesson.id)}
                  disabled={completedLessons.includes(lesson.id)}
                >
                  {completedLessons.includes(lesson.id) ? '✓ Completed' : 'Mark as Complete'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseLearning;
