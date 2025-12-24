import React,{useState} from "react";
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Homepage/Home/Home";
import About from "./components/About/About";
import Explore from "./components/Courses/Explore/Explore";
import Contact from "./components/Contact/Contact";
import Search_Explore from "./components/Courses/Explore/Search_Explore";
import { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
// import CourseDetailsCard from "./components/Courses/Explore/Course_Details/CourseDetailsCard";
import CourseDetailsCard from './components/Courses/Explore/Course_Details/CourseDetailsCard'
import  HomeEg  from "./components/Homeeg/HomeEg";
import CourseCard from "./components/Courses/Course_Card/CourseCard";
import LoadingBar from 'react-top-loading-bar'
import Compare_Emplore from "./components/Courses/Explore/Compare_Emplore";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import CourseDetailPage from "./components/Courses/CourseDetailPage";
import Cart from "./components/Cart/Cart";
import CourseDetailsModal from "./components/Courses/CourseDetailsModal";
import CourseLearning from "./components/Learning/CourseLearning";

export default function App() {
  const [progress, setProgress] = useState(0)
  return (
    <div>
      <SkeletonTheme baseColor="#313131" highlightColor="#525252">
        <Router>
        <LoadingBar
          height={2}
          color='#667eea'
          progress={progress}
        />
            <Routes>
              <Route path="/" element={<HomeEg />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
              <Route path="about/*" element={<About />} />
              <Route path="explore" element={<Explore setProgress={setProgress} />} />
              <Route path="get_started" element={<Explore setProgress={setProgress} />} />
              <Route path='explore/:courseId' element={<CourseDetailsCard />} />
              <Route path="explore/search" element={<Search_Explore />} />
              <Route path="explore/compare" element={<Compare_Emplore/>} />
              <Route path='explore/search/:courseId' element={<CourseDetailsCard />} />
              <Route path='get_started/:courseId' element={<CourseDetailsCard />} />
              <Route path="get_started/search" element={<Search_Explore />} />
              <Route path="get_started/compare" element={<Compare_Emplore/>} />
              <Route path='get_started/search/:courseId' element={<CourseDetailsCard />} />
              <Route path="contact/*" element={<Contact />} />
              <Route path="course/ai-for-everyone" element={<CourseDetailPage />} />
              <Route path="cart" element={<Cart />} />
              <Route path="course-details" element={<CourseDetailsModal />} />
              <Route path="course-learning/:courseId" element={<CourseLearning />} />
            </Routes>
        </Router>
      </SkeletonTheme>
    </div>
  );
}
