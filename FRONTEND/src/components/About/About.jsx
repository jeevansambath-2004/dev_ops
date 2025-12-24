import React from 'react'
import "./About.css"
import NavbarEg from '../Homeeg/NavbarEg'

export default function About() {
  return (
    <div className='about-wrapper'>
      <NavbarEg />
      <div className='about-content'>
        <h1 className='aboutHeading'>About CourseConnect</h1>
        
        <section className='about-section'>
          <h2>What is CourseConnect?</h2>
          <p>
            CourseConnect is a comprehensive online course discovery and management platform built with the MERN stack (MongoDB, Express, React, Node.js). 
            Our mission is to help learners find, explore, and compare courses from various platforms and institutions.
          </p>
        </section>

        <section className='about-section'>
          <h2>Technology Stack</h2>
          <div className='tech-stack'>
            <div className='tech-item'>
              <h3>Frontend</h3>
              <p>React with Vite for fast development and optimal performance</p>
            </div>
            <div className='tech-item'>
              <h3>Backend</h3>
              <p>Node.js with Express for RESTful API development</p>
            </div>
            <div className='tech-item'>
              <h3>Database</h3>
              <p>MongoDB for flexible and scalable data storage</p>
            </div>
          </div>
        </section>

        <section className='about-section'>
          <h2>Features</h2>
          <ul className='features-list'>
            <li>Browse and explore thousands of online courses</li>
            <li>Advanced search and filtering capabilities</li>
            <li>Compare courses side by side</li>
            <li>View detailed course information and reviews</li>
            <li>Track your favorite courses</li>
            <li>Access course recommendations</li>
          </ul>
        </section>

        <section className='about-section'>
          <h2>Our Vision</h2>
          <p>
            We believe that education should be accessible to everyone. CourseConnect aims to democratize learning by making it easier 
            for students and professionals to discover the best courses suited to their needs and goals.
          </p>
        </section>
      </div>

      <div className="abt-footer">
        Copyright © CourseConnect | 2025 All Rights Reserved. Built with MERN Stack.
      </div>
    </div>
  )
}
