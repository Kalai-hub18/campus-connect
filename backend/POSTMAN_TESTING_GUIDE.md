# Postman Testing Guide - Forgot Password Functionality

## Setup Instructions

1. **Base URL**: Replace `{your-base-url}` with your actual server URL (e.g., `http://localhost:8080` or `http://your-domain.com`)

2. **Headers**: Add these headers to all requests:
   ```
   Content-Type: application/json
   Accept: application/json
   ```

## Test Cases

### 1. Request Password Reset

**Request:**
- **Method**: `POST`
- **URL**: `{your-base-url}/api/auth/forgotPassword`
- **Headers**:
  ```
  Content-Type: application/json
  Accept: application/json
  ```
- **Body** (raw JSON):
  ```json
  {
    "email": "test@example.com"
  }
  ```

**Expected Response (Success - 200):**
```json
{
  "message": "Password reset link generated successfully",
  "reset_link": "http://your-domain.com/api/auth/reset-password-form/abc123token456",
  "token": "abc123token456"
}
```

**Expected Response (Error - 404):**
```json
{
  "error": "Email not found"
}
```

### 2. Validate Reset Token

**Request:**
- **Method**: `GET`
- **URL**: `{your-base-url}/api/auth/reset-password-form/{token}`
- **Headers**:
  ```
  Accept: application/json
  ```
- **Note**: Replace `{token}` with the actual token received from step 1

**Expected Response (Success - 200):**
```json
{
  "message": "Token is valid",
  "token": "abc123token456",
  "user_email": "test@example.com"
}
```

**Expected Response (Error - 404):**
```json
{
  "error": "Invalid or expired token"
}
```

### 3. Update Password

**Request:**
- **Method**: `POST`
- **URL**: `{your-base-url}/api/auth/update-password`
- **Headers**:
  ```
  Content-Type: application/json
  Accept: application/json
  ```
- **Body** (raw JSON):
  ```json
  {
    "token": "abc123token456",
    "new_password": "newpassword123",
    "confirm_password": "newpassword123"
  }
  ```

**Expected Response (Success - 200):**
```json
{
  "message": "Password updated successfully"
}
```

**Expected Response (Error - 400 - Passwords don't match):**
```json
{
  "error": {
    "confirm_password": "Passwords do not match"
  }
}
```

**Expected Response (Error - 400 - Same password):**
```json
{
  "error": {
    "new_password": "New password must be different from old password"
  }
}
```

**Expected Response (Error - 404 - Invalid token):**
```json
{
  "error": "Invalid or expired token"
}
```

## Complete Testing Flow

### Step 1: Test with Valid Email
1. Send POST request to `/api/auth/forgotPassword` with a valid email
2. Copy the token from the response
3. Test GET request to `/api/auth/reset-password-form/{token}`
4. Test POST request to `/api/auth/update-password` with new password

### Step 2: Test with Invalid Email
1. Send POST request to `/api/auth/forgotPassword` with non-existent email
2. Verify you get 404 error

### Step 3: Test with Invalid Token
1. Use an invalid token in the reset password form URL
2. Verify you get 404 error

### Step 4: Test Password Validation
1. Use valid token but different passwords in confirm_password
2. Verify you get validation error
3. Use the same password as current password
4. Verify you get validation error

## Postman Collection

You can import this collection into Postman:

```json
{
  "info": {
    "name": "Forgot Password API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Request Password Reset",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          },
          {
            "key": "Accept",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"email\": \"test@example.com\"\n}"
        },
        "url": {
          "raw": "{{base_url}}/api/auth/forgotPassword",
          "host": ["{{base_url}}"],
          "path": ["api", "auth", "forgotPassword"]
        }
      }
    },
    {
      "name": "Validate Reset Token",
      "request": {
        "method": "GET",
        "header": [
          {
            "key": "Accept",
            "value": "application/json"
          }
        ],
        "url": {
          "raw": "{{base_url}}/api/auth/reset-password-form/{{reset_token}}",
          "host": ["{{base_url}}"],
          "path": ["api", "auth", "reset-password-form", "{{reset_token}}"]
        }
      }
    },
    {
      "name": "Update Password",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          },
          {
            "key": "Accept",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"token\": \"{{reset_token}}\",\n  \"new_password\": \"newpassword123\",\n  \"confirm_password\": \"newpassword123\"\n}"
        },
        "url": {
          "raw": "{{base_url}}/api/auth/update-password",
          "host": ["{{base_url}}"],
          "path": ["api", "auth", "update-password"]
        }
      }
    }
  ],
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:8080"
    },
    {
      "key": "reset_token",
      "value": ""
    }
  ]
}
```

## Environment Variables

Set up these environment variables in Postman:

1. **base_url**: Your server URL (e.g., `http://localhost:8080`)
2. **reset_token**: Will be automatically set from the first API response

## Testing Tips

1. **Use Environment Variables**: Set up the base_url as an environment variable
2. **Extract Token**: Use Postman's "Tests" tab to automatically extract the token:
   ```javascript
   if (pm.response.code === 200) {
       const response = pm.response.json();
       pm.environment.set("reset_token", response.token);
   }
   ```
3. **Test Error Cases**: Make sure to test all error scenarios
4. **Check Database**: Verify the password is actually updated in the database
5. **Test Token Expiry**: Wait for 1 hour and try using an expired token

## Common Issues

1. **CORS Errors**: Make sure your server has CORS properly configured
2. **404 Errors**: Check if the routes are properly defined
3. **Database Errors**: Ensure all stored procedures are created in your database
4. **Token Issues**: Verify the token format and expiry time

## Verification Steps

After successful password reset:
1. Try logging in with the old password (should fail)
2. Try logging in with the new password (should succeed)
3. Check that the reset_token is cleared from the database 