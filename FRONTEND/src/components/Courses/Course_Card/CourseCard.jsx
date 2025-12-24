import React, { useState } from 'react';
import './MarvellousMacawArticle.css';
import { Link, useNavigate } from 'react-router-dom';

const CourseCard = ({ data }) => {
  const [desc, setDesc] = useState(data.description.slice(0, 80));
  const [readMore, setReadMore] = useState("Read More...");
  const navigate = useNavigate();

  const handleReadMore = () => {
    if (desc === data.description.slice(0, 80)) {
      setDesc(data.description);
      setReadMore("Read Less...");
    } else {
      setDesc(data.description.slice(0, 80));
      setReadMore("Read More...");
    }
  };

  const handleViewDetails = () => {
    const courseData = {
      id: data.ID,
      title: data.title,
      price: data.price || 49.99,
      image: data.images,
      description: data.description,
      platform: data.platform || 'CourseConnect'
    };
    localStorage.setItem('selectedCourse', JSON.stringify(courseData));
    navigate('/course-details');
  };

  return (
    <div className="card-ontainer">
      <div className="square">
        <div className="mask">
          <Link to={`./${data.ID}`}>
            <img
              src={data.images}
              alt="Course Cover"
            />
          </Link>
        </div>
        <div className="h1">
          <Link to={`./${data.ID}`} className='link-title'>
            {data.title}
          </Link>
        </div>
        <p onClick={handleReadMore} className='courseCard-desc'>
          {desc} <span onClick={handleReadMore}><b> {readMore} </b></span>
        </p>
        <div className="button-group">
          <button onClick={handleViewDetails} className='button button-primary'>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
