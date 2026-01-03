<?php
// app/Controllers/UserController.php
namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;

class UserController extends ResourceController
{
    protected $format = 'json';

    public function __construct()
    {
        // Add CORS headers
        header('Access-Control-Allow-Origin: http://localhost:5173');
        header('Access-Control-Allow-Headers: X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Request-Method');
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE');
        header('Access-Control-Allow-Credentials: true');
    }

    // Fetch user data
    public function getUsers()
    {
        try {
            $model = new \App\Models\UserModels();
            $users = $model->findAll();

            if (empty($users)) {
                return $this->respond(['message' => 'No users found'], 404);
            }

            return $this->respond($users);
        } catch (\Exception $e) {
            return $this->failServerError('An error occurred while fetching users');
        }
    }
}
