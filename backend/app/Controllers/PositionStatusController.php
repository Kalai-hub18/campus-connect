<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\PositionStatusModel;

class PositionStatusController extends ResourceController
{
    protected $model;

    public function __construct()
    {
        $this->model = new PositionStatusModel();
    }

    public function updateRoundStatus()
    {
        $json = $this->request->getJSON();

        if (!isset($json->application_id) || !isset($json->round_name) || !isset($json->status)) {
            return $this->failValidationErrors('application_id, round_name, and status are required.');
        }

        $result = $this->model->updateRoundStatus(
            $json->application_id,
            $json->round_name,
            $json->status
        );

        return $this->respond([
            'status' => 'success',
            'message' => 'Round status updated successfully',
            'data' => $result
        ]);
    }

    public function getAllPositionStatus()
    {
        $data = $this->model->getAllStatuses();

        return $this->respond([
            'status' => 'success',
            'data' => $data
        ]);
    }
}
