<?php

namespace App\Controllers;
use App\Models\UserModel;
use CodeIgniter\RESTful\ResourceController;
helper('jwt');

class AuthController extends ResourceController{

    public function options()
    
{
    return $this->response
        ->setHeader('Access-Control-Allow-Origin', '*')
        ->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE')
        ->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        ->setStatusCode(200);
}
    

    
    public function testCors() {
        return $this->respond(['message' => 'CORS is working!'], 200);
    }
    
  public function register()
{
    $data = $this->request->getJSON();
    $model = new UserModel();

    $firstName = $data->firstName ?? null;
    $lastName = $data->lastName ?? null;
    $email = $data->email ?? null;
    $password = $data->password ?? null;
    $userType = $data->userType ?? null;
    $companyName = $data->companyName ?? null; // ✅ new

    // Validate userType
    if (!in_array($userType, ['student', 'hr'])) {
        return $this->failValidationErrors([
            'userType' => 'Invalid user type. Must be either "student" or "hr"'
        ]);
    }

    // ✅ HR must provide company name
    if ($userType === 'hr' && empty($companyName)) {
        return $this->failValidationErrors([
            'companyName' => 'Company name is required for HR registration.'
        ]);
    }

    try {
        $model->registerUser($firstName, $lastName, $email, $password, $userType, $companyName);
        return $this->respond(['message' => 'Registration successful'], 201);
    } catch (\Exception $e) {
        if ($e->getMessage() === 'Email already exists') {
            return $this->failValidationErrors(['email' => 'Email already exists']);
        }
        return $this->fail($e->getMessage());
    }
}


    public function login()
    {
        $data=$this->request->getJSON();
        $model=new UserModel();


        $email=$data->email;
        $password=$data->password;

        $user = $model->loginUser($email, $password);
        if ($user && !empty($user)) {
             $user = $user[0];
            $token = createJWT([
            'id' => $user->id, 
            'email' => $user->email
        ]);
            return $this->respond([
                'status' => 'success',
                'message' => 'Login successful',
                'token'   => $token, 
                'user' => $user]);
        } else {
            return $this->failUnauthorized('Invalid email or password');
        }

    }

    public function forgotPassword()
    {
        $data = $this->request->getJSON();
        
        // Validate that email is provided
        if (!isset($data->email) || empty($data->email)) {
            return $this->failValidationErrors(['email' => 'Email is required']);
        }
        
        $email = $data->email;
        $model = new UserModel();
        $user = $model->getByEmail($email);

        if (!$user) {
            return $this->failNotFound('Email not found');
        }

        $token = bin2hex(random_bytes(32));
        $expiry = date("Y-m-d H:i:s", strtotime("+1 hour"));

        // Debug: Log token generation
        log_message('debug', 'Generated token: ' . $token);
        log_message('debug', 'Token expiry: ' . $expiry);
        log_message('debug', 'For email: ' . $email);

        $model->storeResetToken($email, $token, $expiry);

        $resetLink = base_url("api/auth/reset-password-form/$token");

        // Return the reset link directly since we're not sending emails
        return $this->respond([
            'message' => 'Password reset link generated successfully',
            'reset_link' => $resetLink,
            'token' => $token
        ]);
    }

    public function forgotPasswordForm()
    {
        return view('forgot-password-form');
    }

    public function resetPasswordForm($token)
    {
        $model = new UserModel();
        
        // Debug: Log the token being searched
        log_message('debug', 'Searching for token: ' . $token);
        
        $user = $model->getByToken($token);

        // Debug information
        if (!$user) {
            // Log the token for debugging
            log_message('error', 'Token not found: ' . $token);
            
            // Check if any users have reset tokens
            $db = \Config\Database::connect();
            $result = $db->query("SELECT Email, reset_token, reset_token_expiry FROM users WHERE reset_token IS NOT NULL");
            $usersWithTokens = $result->getResultArray();
            log_message('error', 'Users with reset tokens: ' . json_encode($usersWithTokens));
            
            // Also check for exact token match without expiry check
            $exactMatch = $db->query("SELECT Email, reset_token, reset_token_expiry FROM users WHERE reset_token = ?", [$token]);
            $exactResult = $exactMatch->getResultArray();
            log_message('error', 'Exact token match (without expiry): ' . json_encode($exactResult));
            
            // Check current time vs expiry times
            $currentTime = date('Y-m-d H:i:s');
            log_message('error', 'Current time: ' . $currentTime);
        }

        if (!$user) {
            return $this->failNotFound('Invalid or expired token');
        }

        // Check if this is an API request or direct view request
        $acceptHeader = $this->request->getHeaderLine('Accept');
        
        if (strpos($acceptHeader, 'application/json') !== false) {
            // API request - return JSON
            return $this->respond([
                'message' => 'Token is valid',
                'token' => $token,
                'user_email' => $user['Email']
            ]);
        } else {
            // Direct view request - render HTML form
            return view('reset-password-form', ['token' => $token]);
        }
    }

    public function updatePassword()
    {
        $data = $this->request->getJSON();
        $token = $data->token;
        $newPassword = $data->new_password;
        $confirmPassword = $data->confirm_password;

        $model = new UserModel();
        $user = $model->getByToken($token);

        if (!$user) {
            return $this->failNotFound('Invalid or expired token');
        }

        if ($newPassword !== $confirmPassword) {
            return $this->failValidationErrors(['confirm_password' => 'Passwords do not match']);
        }

        if ($newPassword === $user['Password']) {
            return $this->failValidationErrors(['new_password' => 'New password must be different from old password']);
        }

        try {
            $model->resetPassword($token, $newPassword);
            return $this->respond(['message' => 'Password updated successfully']);
        } catch (\Exception $e) {
            return $this->failServerError('Failed to update password');
        }
    }

    public function testResetToken()
    {
        $db = \Config\Database::connect();
        
        // Test data
        $testEmail = 'test@example.com';
        $testToken = 'testtoken123';
        $testExpiry = date("Y-m-d H:i:s", strtotime("+1 hour"));
        
        try {
            // Test ResetToken procedure
            $result = $db->query("CALL ResetToken(?, ?, ?)", [$testEmail, $testToken, $testExpiry]);
            log_message('debug', 'ResetToken procedure executed successfully');
            
            // Test GetUserByToken procedure
            $user = $db->query("CALL GetUserByToken(?)", [$testToken]);
            $userResult = $user->getResultArray();
            log_message('debug', 'GetUserByToken result: ' . json_encode($userResult));
            
            return $this->respond([
                'message' => 'Stored procedures test completed',
                'reset_token_result' => 'success',
                'get_user_result' => $userResult
            ]);
            
        } catch (\Exception $e) {
            log_message('error', 'Stored procedure test failed: ' . $e->getMessage());
            return $this->failServerError('Stored procedure test failed: ' . $e->getMessage());
        }
    }

    public function phpTimeTest()
    {
        echo "PHP Timezone: " . date_default_timezone_get() . "<br>";
        echo "PHP Current Time: " . date('Y-m-d H:i:s') . "<br>";
    }
}