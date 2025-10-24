import React, { useState } from 'react';

function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    if (!name || !email) {
      setError('All fields are required!');
      return;
    }

    // Simple email validation using regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address!');
      return;
    }

    setError(''); // Clear any previous error
    alert(`Form submitted successfully!\nName: ${name}\nEmail: ${email}`);

    // Optionally clear form fields
    setName('');
    setEmail('');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>User Form</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ margin: '10px' }}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: '8px', width: '250px' }}
          />
        </div>

        <div style={{ margin: '10px' }}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: '8px', width: '250px' }}
          />
        </div>

        {error && (
          <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>
        )}

        <button
          type="submit"
          style={{
            marginTop: '10px',
            padding: '8px 16px',
            backgroundColor: '#007BFF',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default UserForm;
