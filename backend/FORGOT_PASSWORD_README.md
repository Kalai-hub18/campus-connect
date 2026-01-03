# Forgot Password Functionality

This implementation provides a forgot password feature without requiring SMTP configuration for email sending. Instead, it generates a reset link that can be accessed directly.

## How it Works

1. **User requests password reset**: User enters their email address
2. **System generates reset token**: A secure token is generated and stored in the database with an expiry time (1 hour)
3. **Reset link is provided**: The system returns a reset link that the user can click
4. **User resets password**: User clicks the link and enters a new password
5. **Password is updated**: The old password is replaced with the new one

## API Endpoints

### 1. Request Password Reset
- **URL**: `POST /api/auth/forgotPassword`
- **Body**: 
```json
{
    "email": "user@example.com"
}
```
- **Response**:
```json
{
    "message": "Password reset link generated successfully",
    "reset_link": "http://your-domain.com/api/auth/reset-password-form/token123",
    "token": "token123"
}
```

### 2. Validate Reset Token
- **URL**: `GET /api/auth/reset-password-form/{token}`
- **Response**:
```json
{
    "message": "Token is valid",
    "token": "token123",
    "user_email": "user@example.com"
}
```

### 3. Update Password
- **URL**: `POST /api/auth/update-password`
- **Body**:
```json
{
    "token": "token123",
    "new_password": "newpassword123",
    "confirm_password": "newpassword123"
}
```
- **Response**:
```json
{
    "message": "Password updated successfully"
}
```

## Web Interface

### Forgot Password Form
- **URL**: `GET /forgot-password`
- **Description**: A user-friendly form where users can enter their email to request a password reset

### Reset Password Form
- **URL**: `GET /api/auth/reset-password-form/{token}`
- **Description**: A form where users can enter their new password (accessed via the reset link)

## Database Requirements

Make sure your `users` table has the following columns:
- `reset_token` (VARCHAR(100)) - Stores the reset token
- `reset_token_expiry` (DATETIME) - Stores the token expiry time

## Stored Procedures Required

1. **GetUserByEmail** - Retrieves user by email
2. **GetUserByToken** - Retrieves user by reset token
3. **ResetToken** - Stores reset token and expiry
4. **ResetPassword** - Updates password and clears token

## Security Features

- Tokens expire after 1 hour
- Tokens are cleared after password reset
- Passwords must be different from the old password
- Token validation ensures only valid tokens can be used

## Frontend Integration

For frontend applications, you can:

1. **Request reset**: Call the forgot password API
2. **Display reset link**: Show the returned reset link to the user
3. **Handle reset**: Either redirect to the reset link or implement your own reset form using the API endpoints

## Example Usage

### Step 1: User requests password reset
```javascript
const response = await fetch('/api/auth/forgotPassword', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'user@example.com' })
});
const data = await response.json();
console.log('Reset link:', data.reset_link);
```

### Step 2: User clicks reset link and enters new password
```javascript
const response = await fetch('/api/auth/update-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        token: 'token123',
        new_password: 'newpassword123',
        confirm_password: 'newpassword123'
    })
});
const data = await response.json();
console.log('Result:', data.message);
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `400` - Bad request (validation errors)
- `404` - Not found (email not found, invalid token)
- `500` - Server error

Error responses include descriptive messages to help users understand what went wrong. 