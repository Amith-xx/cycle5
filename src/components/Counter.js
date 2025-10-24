import React,{useState} from 'react'

const Counter = () => {

  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h2>Counter Value: {count}</h2>
      <button  className="btn btn-success"onClick={() => setCount(count + 1)}>Increment</button>
      <button  className="btn btn-danger"onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
        Decrement
      </button>
    </div>
  );
}

export default Counter
