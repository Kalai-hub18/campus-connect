<?php

namespace App\Controllers;

use App\Models\JobModels;
use App\Models\ApplicationModel;
use CodeIgniter\RESTful\ResourceController;
use App\Models\ShortlistedCandidatesModel;

class JobController extends ResourceController{

    public function options()
    {
        header("Access-Control-Allow-Origin: http://localhost:5173");
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
        header("Access-Control-Allow-Headers: Content-Type, Authorization");
        return $this->response->setStatusCode(200);
    }


    public function createJob()
    {
        helper(['form']);

        $jobModel = new JobModels();

        // Simulating the logged-in HR ID
        // $hr_id = session()->get('user_id'); // Make sure user is logged in

        // if (!$hr_id) {
        //     return $this->response->setJSON([
        //         'status' => 'error',
        //         'message' => 'User not authenticated.'
        //     ]);
        // }

        $json = $this->request->getJSON();

        $data = [
            'hr_id'       => $json->hr_id,
            'job_title'   => $json->job_title,
            'department'  => $json->department,
            // 'company_name' => $json->company_name,
            'job_type'    => $json->job_type,
            'location'    => $json->location,
            'description' => $json->description,
            'salary'      => $json->salary,
            'vacancies'   => $json->vacancies,
        ];

        try {
            $jobModel->createJob($data);
            return $this->response->setJSON([
                'status' => 'success',
                'message' => 'Job posted successfully.'
            ]);
        } catch (\Exception $e) {
            return $this->response->setJSON([
                'status' => 'error',
                'message' => $e->getMessage()
            ]);
        }
    }
    public function getAllJobs(){
        $jobModel= new JobModels();
        $jobs= $jobModel->GetAllJobs();
       // Convert to array if it's a result object
       if (is_object($jobs) && method_exists($jobs, 'getResultArray')) {
        $jobs = $jobs->getResultArray();
    }
        return $this->response->setJSON([
            'status' => 'success',
            'data' => $jobs
        ]);
    }
    
    public function getAllApplications($hr_id) {
        $jobModel = new JobModels();
        $result = $jobModel->GetAllApplications($hr_id);
        
        if ($result) {
            $data = $result->getResultArray();
            
            // Extract counts from the first row
            $counts = [];
            if (!empty($data)) {
                $counts = [
                    'pending' => (int)$data[0]['pending_count'],
                    'selected' => (int)$data[0]['selected_count'],
                    'rejected' => (int)$data[0]['rejected_count'],
                    'total' => (int)$data[0]['total_count']
                ];
                
                // Remove count columns from application data
                foreach ($data as &$row) {
                    unset($row['pending_count']);
                    unset($row['selected_count']);
                    unset($row['rejected_count']);
                    unset($row['total_count']);
                }
            }
            
            return $this->response->setJSON([
                'status' => 'success',
                'data' => $data,
                'counts' => $counts
            ]);
        }
        
        return $this->response->setJSON([
            'status' => 'error',
            'message' => 'Failed to fetch applications'
        ]);
    }

    public function getJobsById($hr_id){
        $jobModel= new JobModels(); 
        $jobsById = $jobModel->GetJobsById($hr_id);

        if(is_object($jobsById) && method_exists($jobsById, 'getResultArray')) {
            $jobsById = $jobsById->getResultArray();
        }
        return $this->response->setJSON([
"status"=>'success',
'data'=>$jobsById

        ]);


    }
    public function Getcount($hr_id){
        $jobModel = new JobModels();
        $countJob = $jobModel->Getcount($hr_id);

        // If $countJob is a result object, extract the value
        if (is_object($countJob) && method_exists($countJob, 'getRowArray')) {
            $countJob = $countJob->getRowArray();
        }

        return $this->response->setJSON([
            'status' => 'success',
            'count' => $countJob
        ]);
    }

    public function deleteJobById($job_id){
        $jobModel = new JobModels();
        $db = \Config\Database::connect();
        $query = $db->query("CALL DeleteJobById(?)", [$job_id]);
        $affectedRows = $db->affectedRows();

        if ($affectedRows > 0) {
            // Success
            return $this->response->setJSON([
                'status' => 'success',
                'message' => 'Job deleted successfully.'
            ]);
        } else {
            // Error: ID did not exist
            return $this->response->setJSON([
                'status' => 'error',
                'message' => 'Job ID does not exist.'
            ]);
        }
    }
    public function EditJobById($job_id){
        $jobModel = new JobModels();
        $editJobById = $jobModel->EditJobById($job_id);

        // Convert to array if it's a result object
        if (is_object($editJobById) && method_exists($editJobById, 'getResultArray')) {
            $editJobById = $editJobById->getResultArray();
        }

        return $this->response->setJSON([
            'status' => 'success',
            'data' => $editJobById
        ]);
    }
 

    public function updateJobById($job_id)
    {
        $jobModel = new JobModels();
        $json = $this->request->getJSON();

        // Prepare the data array with only the fields you want to update
        $data = [
            'job_title'   => $json->job_title ?? null,
            'department'  => $json->department ?? null,
            'job_type'    => $json->job_type ?? null,
            'location'    => $json->location ?? null,
            'description' => $json->description ?? null,
            'salary'      => $json->salary ?? null,
            'vacancies'   => $json->vacancies ?? null,
            // add other fields as needed
        ];

        // Remove null values (fields not provided in the request)
        $data = array_filter($data, function($value) { return !is_null($value); });

        // Check if the job exists before updating
        if (!$jobModel->where('job_id', $job_id)->first()) {
            return $this->response->setJSON([
                'status' => 'error',
                'message' => 'Job ID does not exist.'
            ]);
        }

        // Perform the update
        if ($jobModel->update($job_id, $data)) {
            return $this->response->setJSON([
                'status' => 'success',
                'message' => 'Job updated successfully.'
            ]);
        } else {
            return $this->response->setJSON([
                'status' => 'error',
                'message' => 'Failed to update job.'
            ]);
        }
    }

    public function updateApplicationsStatus($application_id) {
        $ApplicationModel = new ApplicationModel();
        $json = $this->request->getJSON();

        // Prepare the data array with only the fields you want to update
        $data = [
            'status' => $json->status ?? null,
            // add other fields as needed
        ];

        // Remove null values (fields not provided in the request)
        $data = array_filter($data, function($value) { return !is_null($value); });

        // Check if the application exists before updating
        if (!$ApplicationModel->where('application_id', $application_id)->first()) {
            return $this->response->setJSON([
                'status' => 'error',
                'message' => 'Application ID does not exist.'
            ]);
        }

        // Perform the update
        if ($ApplicationModel->updateApplicationStatus($application_id, $data)) {
            return $this->response->setJSON([
                'status' => 'success',
                'message' => 'Application status updated successfully.'
            ]);
        } else {
            return $this->response->setJSON([
                'status' => 'error',
                'message' => 'Failed to update application status.'
            ]);
        }

}

public function getShortlistedCandidates($hr_id) {
    $ShortlistedCandidatesModel = new ShortlistedCandidatesModel();
    $candidates = $ShortlistedCandidatesModel->getAllCandidates($hr_id);
    return $this->response->setJSON($candidates);
}


}

   

