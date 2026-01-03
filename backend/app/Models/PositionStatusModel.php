<?php

namespace App\Models;

use CodeIgniter\Model;
use Exception;

class PositionStatusModel extends Model
{
    protected $db;

    public function __construct()
    {
        parent::__construct();
        $this->db = \Config\Database::connect();
    }

    public function updateRoundStatus($application_id, $round_name, $status)
    {
        $query = "CALL UpdatePositionStatus(?, ?, ?)";

        $result = $this->db->query($query, [$application_id, $round_name, $status]);
        
        if ($result) {
            // Get the result from the stored procedure if it returns any
            $row = $result->getRowArray();
            return $row ?? null;
        }
        
        return null;
    }

    public function getAllStatuses()
    {
        return $this->db->table('position_status')
            ->select('application_id, student_name, Screening_assessment, technical_round, hr_round, position_filled, updated_at')
            ->get()
            ->getResultArray();
    }
}
