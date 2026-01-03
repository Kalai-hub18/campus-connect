<?php 
namespace App\Models;
use CodeIgniter\Model;

class JobModels extends Model
{
    
        protected $table      = 'job_postings';
        protected $primaryKey = 'job_id';
    
        protected $allowedFields = [
            'hr_id',
            'job_title',
            'department',
            'job_type',
            'location',
            'description',
            'company_name',
            'salary',
            'vacancies',
            'created_at',
            'updated_at'
        ];
    
    
  public function createJob($data)
{
    $db = \Config\Database::connect();

    // Fetch company_id for this HR
    $companyQuery = $db->query("SELECT id FROM companies WHERE hr_id = ?", [$data['hr_id']]);
    $company = $companyQuery->getRow();

    if (!$company) {
        throw new \Exception('Company not found for this HR.');
    }

    $company_id = $company->id;

    return $db->query("CALL InsertJobs(?, ?, ?, ?, ?, ?, ?, ?, ?)", [
        $data['hr_id'],
        $company_id,            // Pass company_id, not company_name
        $data['job_title'],
        $data['department'],
        $data['job_type'],
        $data['location'],
        $data['description'],
        $data['salary'],
        $data['vacancies']
    ]);
}


    public function GetAllJobs()
    {
        $db = \Config\Database::connect();
        return $db->query("CALL GetAllJobs()");
    }

    public function GetAllApplications($hr_id)
    {
        $db=\config\Database::connect();
       $hr_id = (int) $hr_id; // make sure it's integer
    return $db->query("CALL GetAllApplicationsByHR($hr_id)");
    }

    public function GetJobsById($hr_id)
    {   
        $db=\config\Database::connect();
        return $db->query("CALL GETJobsById(?)",[$hr_id]);
    }
    public function Getcount($hr_id){
        $db=\config\Database::connect();
        return $db->query("CALL GetCountofJobs(?)",  [$hr_id]);
    }

public function deleteJob($job_id){
    $db=\config\Database::connect();
    return $db->query("CALL DeleteJobByID(?)",[$job_id]);
}
  
public function EditJobById($job_id){
    $db=\config\Database::connect();
    return $db->query("CALL GetJobBYJid($job_id)",[$job_id]);
}
public function UpdateJobById($job_id){

    $db=\config\Database::connect();
    return $db->query("CALL UpdateJobById($job_id)",[$job_id] );

}

}

