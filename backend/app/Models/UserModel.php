<?php 
namespace App\Models;
use CodeIgniter\Model;

class UserModel extends Model
{
    protected $table='users';
    protected $allowedFields=['first_name','last_name','Email','Password','user_type','reset_token_expiry','reset_token','company_name'];

    public function registerUser($firstName,$lastName,$email,$password,$userType,$companyName=null){
        $db = \Config\Database::connect();  
        try {
            $query = $db->query("CALL InsertUser(?,?,?,?,?,?)", [$firstName,$lastName, $email, $password, $userType,$companyName]);
            return $query->getResult();
        } catch (\Exception $e) {
            if (strpos($e->getMessage(), 'Email already exists') !== false) {
                throw new \Exception('Email already exists');
            }
            throw $e;
        }
    } 
    
    public function loginUser($email, $password)
    {
        $db = \Config\Database::connect();
        $query = $db->query("CALL LoginUser(?, ?)", [$email, $password]);
        return $query->getResult();
    }

    public function getByEmail($email)
    {
        $db = \Config\Database::connect();
        $query = $db->query("CALL GetUserByEmail(?)", [$email]);
        return $query->getRowArray();
    }

    public function getByToken($token)
    {
        $db = \Config\Database::connect();
        $query = $db->query("CALL GetUserByToken(?)", [$token]);
        return $query->getRowArray();
    }

    public function storeResetToken($email, $token, $expiry)
    {
        $db = \Config\Database::connect();
        return $db->query("CALL ResetToken(?, ?, ?)", [$email, $token, $expiry]);
    }

    public function resetPassword($token, $newPassword)
    {
        $db = \Config\Database::connect();
        return $db->query("CALL ResetPassword(?, ?)", [$token, $newPassword]);
    }
}