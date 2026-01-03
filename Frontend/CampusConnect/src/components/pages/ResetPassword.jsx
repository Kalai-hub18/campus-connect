import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ResetPassword() {
  const { token } = useParams();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [tokenValid, setTokenValid] = useState(true);

  useEffect(() => {
    // Validate token on page load
    const validateToken = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/auth/reset-password-form/${token}`, {
          headers: {
            Accept: 'application/json'
          }
        });

        setUserEmail(response.data.user_email);
      } catch (error) {
        setTokenValid(false);
        setMessage('Invalid or expired token.');
      }
    };

    validateToken();
  }, [token]);

  const handleReset = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/updatePassword',
        {
          token: token,
          new_password: newPassword,
          confirm_password: confirmPassword
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          }
        }
      );

      setMessage(response.data.message);
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage('An error occurred while resetting password.');
      }
    }
  };

  if (!tokenValid) {
    return <p style={{ color: 'red' }}>{message}</p>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Reset Password</h2>
      <p>Resetting password for: <strong>{userEmail}</strong></p>
      <form onSubmit={handleReset}>
        <input
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Update Password</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default ResetPassword;
