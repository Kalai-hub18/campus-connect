<?php
namespace App\Models;
use CodeIgniter\Model;
class ApplicationModel extends Model
{
    protected $table      = 'applications';
    protected $primaryKey = 'application_id';

    protected $allowedFields = [
        'application_id',
        'student_id',
        'job_id',
        'resume_url',
        'cover_letter',
        'status', // e.g., 'pending', 'reviewed', 'accepted', 'rejected'
        'applied_at'
    ];
    public function updateApplicationStatus($application_id, $status) {
    $db = \Config\Database::connect();
    return $db->query("CALL UpdateApplicationStatus(?, ?)", [$application_id, $status]);
}

    public function getRecentApplicationsByHr($hrId, $limit = 8)
    {
        return $this->where('hr_id', $hrId)
                    ->orderBy('applied_at', 'DESC')
                    ->limit($limit)
                    ->findAll();
    }
}

