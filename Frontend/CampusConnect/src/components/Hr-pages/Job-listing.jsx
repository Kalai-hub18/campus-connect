import React, { useState, useEffect } from "react";
import api from "../../Api";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import EditJobModal from "./EditJobModal";
import MiniDrawer from "../Drawer"; // ✅ use MiniDrawer here
import Swal from "sweetalert2";
import { Typography } from "@mui/material";

export default function DataGridDemo() {
  const [rows, setRows] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Fetch job listings
  useEffect(() => {
    const id = user?.id;
    if (!id) return console.error("No user ID found.");
    api
      .get(`/getJobsById/${id}`)
      .then((response) => {
        setRows(response.data.data.map((row) => ({ ...row, id: row.job_id })));
      })
      .catch((error) => {
        console.error("Error fetching job listings:", error);
      });
  }, []);

  // ✅ Delete job
  const handleDelete = (row) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This job will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        api
          .delete(`/deleteJobById/${row.job_id}`)
          .then(() => {
            setRows((prevRows) =>
              prevRows.filter((job) => job.job_id !== row.job_id)
            );
            Swal.fire("Deleted!", "Job has been deleted successfully.", "success");
          })
          .catch((error) => {
            console.error("Error deleting job:", error);
            Swal.fire("Error", "Failed to delete the job.", "error");
          });
      }
    });
  };

  // ✅ Edit Job
  const handleEdit = (row) => {
    setEditingJob(row);
  };

  // ✅ Table Columns
  const columns = [
    { field: "job_title", headerName: "Job Title", flex: 1 },
    { field: "description", headerName: "Job Description", flex: 2 },
    { field: "location", headerName: "Location", width: 140 },
    { field: "department", headerName: "Department", width: 140 },
    { field: "job_type", headerName: "Job Type", width: 120 },
    { field: "vacancies", headerName: "Vacancies", width: 100 },
    { field: "salary", headerName: "Salary", width: 100 },
    {
      field: "Edit",
      headerName: "Edit",
      width: 80,
      sortable: false,
      renderCell: (params) => (
        <i
          className="bi bi-pencil"
          style={{ cursor: "pointer" }}
          onClick={() => handleEdit(params.row)}
        ></i>
      ),
    },
    {
      field: "Delete",
      headerName: "Delete",
      width: 80,
      sortable: false,
      renderCell: (params) => (
        <i
          className="bi bi-trash"
          style={{ cursor: "pointer" }}
          onClick={() => handleDelete(params.row)}
        ></i>
      ),
    },
  ];

  return (
    <MiniDrawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 1, sm: 4 },
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: 600, color: "#2d3a4a", mb: 3 }}
        >
          Job Listings
        </Typography>

        <Box sx={{ width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{
              pagination: { paginationModel: { pageSize: 5 } },
            }}
            pageSizeOptions={[5]}
            checkboxSelection
            disableRowSelectionOnClick
            sx={{
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#f0f4fa",
                fontWeight: "bold",
              },
              "& .MuiDataGrid-cell": { fontSize: "1rem" },
              "& .MuiDataGrid-footerContainer": {
                backgroundColor: "#f0f4fa",
              },
              border: "none",
            }}
            autoHeight
          />
        </Box>

        {editingJob && (
          <EditJobModal
            job={editingJob}
            onClose={() => setEditingJob(null)}
            onSave={(updatedJob) => {
              setRows((rows) =>
                rows.map((j) =>
                  j.job_id === updatedJob.job_id ? updatedJob : j
                )
              );
              setEditingJob(null);
            }}
          />
        )}
      </Box>
    </MiniDrawer>
  );
}
