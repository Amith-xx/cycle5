import React, { useState } from 'react';

function ColorChanger() {
  const [color, setColor] = useState('black');

  const changeColor = () => {
    setColor(color === 'black' ? 'blue' : 'black');
  };

  return (
    <div>
      <h2 style={{ color: color }}>Hello React!</h2>
      <button onClick={changeColor}>Change Color</button>
    </div>
  );
}

export default ColorChanger;
