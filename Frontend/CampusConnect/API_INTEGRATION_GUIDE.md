# Complete Guide: Backend-Frontend API Integration

## 🎯 Quick Memory Checklist

**Remember this acronym: BAFE**
- **B**ackend Setup
- **A**PI Endpoints
- **F**rontend Setup
- **E**rror Handling

---

## 📋 Step-by-Step Procedure

### Step 1: Backend Setup (PHP/CodeIgniter)

#### 1.1 Create Controller
```php
<?php
namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;

class AuthController extends ResourceController
{
    public function login()
    {
        $data = $this->request->getJSON();
        $model = new UserModel();
        
        $email = $data->email;
        $password = $data->password;
        
        $user = $model->loginUser($email, $password);
        
        if ($user && !empty($user)) {
            return $this->respond([
                'message' => 'Login successful', 
                'user' => $user[0]
            ]);
        } else {
            return $this->failUnauthorized('Invalid email or password');
        }
    }
}
```

#### 1.2 Create Model
```php
<?php
namespace App\Models;

use CodeIgniter\Model;

class UserModel extends Model
{
    public function loginUser($email, $password)
    {
        $db = \Config\Database::connect();
        $query = $db->query("CALL LoginUser(?, ?)", [$email, $password]);
        return $query->getResult();
    }
}
```

#### 1.3 Set Up Routes
```php
// In app/Config/Routes.php
$routes->post('api/login', 'AuthController::login');
```

#### 1.4 Enable CORS (Important!)
```php
// In app/Config/Cors.php or add headers in controller
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
```

---

### Step 2: Frontend Setup (React)

#### 2.1 Install Dependencies
```bash
npm install axios
```

#### 2.2 Create API Configuration
```javascript
// src/Api.jsx
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api/',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000,
});

export default api;
```

#### 2.3 Create Login Component
```javascript
import React, { useState } from 'react';
import api from '../Api';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = async (event) => {
    event.preventDefault();
    
    const form = event.currentTarget;
    const email = form.email.value;
    const password = form.password.value;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await api.post('login', {
        email: email,
        password: password
      });
      
      if (response.data.message === 'Login successful') {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        // Redirect to dashboard
        navigate('/dashboard');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
      {error && <p style={{color: 'red'}}>{error}</p>}
    </form>
  );
}
```

---

## 🔧 Common Issues & Solutions

### Issue 1: CORS Error
**Error**: `Access to fetch at 'http://localhost:8080/api/login' from origin 'http://localhost:3000' has been blocked by CORS policy`

**Solution**: Add CORS headers in your PHP backend
```php
header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
```

### Issue 2: FormData Error
**Error**: `Failed to construct 'FormData': parameter 1 is not of type 'HTMLFormElement'`

**Solution**: Use direct form access instead of FormData
```javascript
// ❌ Wrong
const data = new FormData(event.currentTarget);

// ✅ Correct
const form = event.currentTarget;
const email = form.email.value;
const password = form.password.value;
```

### Issue 3: Network Error
**Error**: `Network Error`

**Solutions**:
1. Check if backend server is running
2. Verify the correct URL in `baseURL`
3. Check if ports match (frontend: 3000, backend: 8080)

---

## 🧠 Memory Techniques

### 1. **BAFE Acronym**
- **B**ackend Setup
- **A**PI Endpoints  
- **F**rontend Setup
- **E**rror Handling

### 2. **Flow Visualization**
```
Frontend Form → API Call → Backend Controller → Database → Response → Frontend State
```

### 3. **Key Points to Remember**
- **Always** prevent default form submission: `event.preventDefault()`
- **Always** handle loading states
- **Always** handle errors
- **Always** set CORS headers in backend
- **Always** use proper HTTP methods (GET, POST, PUT, DELETE)

---

## 📝 Quick Reference Template

### Backend Controller Template
```php
public function endpointName()
{
    $data = $this->request->getJSON();
    
    // Process data
    $result = $this->model->methodName($data);
    
    if ($result) {
        return $this->respond(['message' => 'Success', 'data' => $result]);
    } else {
        return $this->fail('Error message');
    }
}
```

### Frontend API Call Template
```javascript
const handleSubmit = async (event) => {
  event.preventDefault();
  setLoading(true);
  
  try {
    const response = await api.post('endpoint', {
      // your data
    });
    
    if (response.data.message === 'Success') {
      // Handle success
    }
  } catch (error) {
    setError(error.response?.data?.message || 'Error occurred');
  } finally {
    setLoading(false);
  }
};
```

---

## 🚀 Testing Your Integration

### 1. Test Backend First
```bash
# Using curl
curl -X POST http://localhost:8080/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 2. Test Frontend
- Open browser developer tools (F12)
- Check Network tab for API calls
- Check Console for errors
- Verify localStorage for stored data

### 3. Common Test Cases
- ✅ Valid credentials
- ❌ Invalid credentials  
- ❌ Empty fields
- ❌ Network disconnected
- ❌ Server down

---

## 💡 Pro Tips

1. **Use Environment Variables** for API URLs
2. **Implement Request/Response Interceptors** for debugging
3. **Add Loading States** for better UX
4. **Use Try-Catch** for error handling
5. **Validate Data** on both frontend and backend
6. **Use HTTP Status Codes** properly
7. **Implement Proper Authentication** (JWT, Sessions)
8. **Add Request Timeouts** to prevent hanging requests

---

## 🔄 Complete Integration Flow

1. **User fills form** → Frontend validation
2. **Form submission** → `event.preventDefault()`
3. **API call** → `axios.post('/api/endpoint', data)`
4. **Backend receives** → Controller processes request
5. **Database query** → Model executes query
6. **Response sent** → JSON response to frontend
7. **Frontend handles** → Success/Error state update
8. **UI updates** → Loading, success, or error display
9. **Navigation** → Redirect to appropriate page

Remember: **Always test each step individually before moving to the next!** 

## Frontend API Integration: Forgot & Reset Password

### 1. Overview
This section describes how the frontend should interact with backend APIs to implement the Forgot Password and Reset Password flows.

---

### 2. Forgot Password

**Endpoint:** `POST /api/auth/forgot-password`

- **Purpose:** Request a password reset link to be sent to the user's email.
- **Request Headers:**
  - `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "email": "user@example.com"
  }
  ```
- **Success Response (200):**
  ```json
  {
    "message": "Password reset link sent to your email."
  }
  ```
- **Error Response (e.g., 404):**
  ```json
  {
    "message": "Email not found."
  }
  ```
- **Integration Example (React/Axios):**
  ```js
  import axios from 'axios';
  async function requestPasswordReset(email) {
    try {
      const response = await axios.post('http://localhost:8080/api/auth/forgot-password', { email }, {
        headers: { 'Content-Type': 'application/json' }
      });
      // Handle success: response.data.message
    } catch (error) {
      // Handle error: error.response.data.message
    }
  }
  ```

---

### 3. Reset Password

#### a. Validate Token
- **Endpoint:** `GET /api/auth/reset-password-form/:token`
- **Purpose:** Validate the reset token and fetch the user's email.
- **Request Headers:**
  - `Accept: application/json`
- **Success Response (200):**
  ```json
  {
    "user_email": "user@example.com"
  }
  ```
- **Error Response:**
  ```json
  {
    "message": "Invalid or expired token."
  }
  ```
- **Integration Example:**
  ```js
  import axios from 'axios';
  async function validateResetToken(token) {
    try {
      const response = await axios.get(`http://localhost:8080/api/auth/reset-password-form/${token}`, {
        headers: { 'Accept': 'application/json' }
      });
      // response.data.user_email
    } catch (error) {
      // error.response.data.message
    }
  }
  ```

#### b. Update Password
- **Endpoint:** `POST /api/auth/updatePassword`
- **Purpose:** Set a new password using the token.
- **Request Headers:**
  - `Content-Type: application/json`
  - `Accept: application/json`
- **Request Body:**
  ```json
  {
    "token": "reset-token-from-url",
    "new_password": "newPassword123",
    "confirm_password": "newPassword123"
  }
  ```
- **Success Response (200):**
  ```json
  {
    "message": "Password updated successfully."
  }
  ```
- **Error Response:**
  ```json
  {
    "message": "Passwords do not match."
  }
  ```
- **Integration Example:**
  ```js
  import axios from 'axios';
  async function updatePassword(token, newPassword, confirmPassword) {
    try {
      const response = await axios.post('http://localhost:8080/api/auth/updatePassword', {
        token,
        new_password: newPassword,
        confirm_password: confirmPassword
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      // response.data.message
    } catch (error) {
      // error.response.data.message
    }
  }
  ```

---

### 4. Error Handling
- Always check for `error.response` and display `error.response.data.message` to the user.
- Handle network errors gracefully with a generic message.

---

### 5. Example Flow
1. **Forgot Password Page**
   - User enters email.
   - Call `POST /api/auth/forgot-password`.
   - Show success/error message.
2. **Reset Password Page**
   - On mount, extract `token` from URL.
   - Call `GET /api/auth/reset-password-form/:token` to validate.
   - If valid, show password reset form.
   - On submit, call `POST /api/auth/updatePassword` with token and new passwords.
   - Show success/error message.

---

### 6. Security Notes
- Always use HTTPS in production.
- Never expose sensitive error details to the user.
- Do not store tokens in local storage or cookies. 