import React, { useState } from 'react';
import CourseList from './CourseList';

function CourseCatalog() {
  const courses = [
    { id: 1, name: 'React Basics', category: 'Web Development' },
    { id: 2, name: 'Node.js Fundamentals', category: 'Web Development' },
    { id: 3, name: 'Python for Data Science', category: 'Data Science' },
    { id: 4, name: 'Machine Learning 101', category: 'Data Science' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCourses =
    selectedCategory === 'All'
      ? courses
      : courses.filter(course => course.category === selectedCategory);

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h2>Course Catalog</h2>
      <select onChange={(e) => setSelectedCategory(e.target.value)}>
        <option value="All">All</option>
        <option value="Web Development">Web Development</option>
        <option value="Data Science">Data Science</option>
      </select>

      <CourseList data={filteredCourses} />
    </div>
  );
}

export default CourseCatalog;
