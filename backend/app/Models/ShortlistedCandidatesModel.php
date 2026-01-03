<?php

namespace App\Models;
use CodeIgniter\Model;

class ShortlistedCandidatesModel extends Model {
    protected $table = 'shortlisted_candidates';
    protected $primaryKey = 'application_id';
    protected $allowedFields = [
        'application_id',
        'hr_id',
        'student_name',
        'email',
        'job_title',
        'resume_url',
        'inserted_at'
    ];

    public function getAllCandidates($hr_id) {
         return $this->where('hr_id', $hr_id)
        ->orderBy('inserted_at', 'DESC')
        ->findAll();
    }
}
