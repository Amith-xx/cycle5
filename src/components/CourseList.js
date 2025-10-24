import React from 'react';

function CourseList({ data }) {
  return (
    <div style={{ marginTop: '20px' }}>
      {data.map(course => (
        <div key={course.id}>
          <p>{course.name} — <b>{course.category}</b></p>
        </div>
      ))}
    </div>
  );
}

export default CourseList;
