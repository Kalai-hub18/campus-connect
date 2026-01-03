import React, { useState } from 'react';
import axios from 'axios';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [resetLink, setResetLink] = useState('');

  const handleForgot = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/forgotPassword',
        { email },
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          }
        }
      );

      setMessage(response.data.message);
      setResetLink(response.data.reset_link);  // show the reset link
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage('An unexpected error occurred');
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Forgot Password</h2>
      <form onSubmit={handleForgot}>
        <input
          type="email"
          placeholder="Enter registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Send Reset Link</button>
      </form>

      {message && <p>{message}</p>}

      {resetLink && (
        <p>
          <strong>Reset Link:</strong>{' '}
          <a href={resetLink} target="_blank" rel="noopener noreferrer">
            {resetLink}
          </a>
        </p>
      )}
    </div>
  );
}

export default ForgotPassword;
