import React, { useEffect, useState } from "react";
import api from "../../Api";
import {
  CssBaseline,
  Typography,
  Box,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import MiniDrawer from "../../components/Drawer";
import Swal from "sweetalert2";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("all");

  const user = JSON.parse(localStorage.getItem("user"));
  const hrId = user?.id;

  // ✅ Fetch HR jobs for dropdown filter
  useEffect(() => {
    api
      .get(`/getAllApplications/${hrId}`)
      .then((res) => {
        setJobs(res.data.data || []);
      })
      .catch((err) => console.error("Error fetching jobs:", err));
  }, [hrId]);

  // ✅ Fetch applications based on selected job
  useEffect(() => {
    const endpoint =
      selectedJob === "all"
        ? `/getAllApplications/${hrId}`
        : `/getApplicationsByJob/${selectedJob}`;

    api
      .get(endpoint)
      .then((res) => {
        const formatted = (res.data.data || []).map((app) => ({
          id: app.application_id,
          full_name: `${app.first_name} ${app.last_name}`,
          job_title: app.job_title,
          status: app.status,
          applied_date: new Date(app.applied_at).toLocaleDateString(),
          resume_url: app.resume_url,
          cover_letter: app.cover_letter,
        }));
        setApplications(formatted);
      })
      .catch((err) => console.error("Error fetching applications:", err));
  }, [selectedJob, hrId]);

  // ✅ Handle status change
  const handleStatusChange = (appId, newStatus) => {
    api
      .put(`/updateApplicationStatus/${appId}`, { status: newStatus })
      .then(() => {
        setApplications((prev) =>
          prev.map((a) =>
            a.id === appId ? { ...a, status: newStatus } : a
          )
        );
        Swal.fire({
          text: "Application status updated successfully!",
          icon: "success",
          timer: 1000,
        });
      })
      .catch((err) => {
        console.error("API error:", err);
        Swal.fire("Error", "Failed to update application status", "error");
      });
  };

  // ✅ Define columns for DataGrid
  const columns = [
    { field: "full_name", headerName: "Name", flex: 1 },
    { field: "job_title", headerName: "Job Title", flex: 1 },
    { field: "status", headerName: "Status", width: 120 },
    { field: "applied_date", headerName: "Applied At", width: 140 },
    {
      field: "resume_url",
      headerName: "Resume",
      width: 130,
      renderCell: (params) => (
        <a
          href={params.value}
          target="_blank"
          rel="noreferrer"
          style={{ color: "#1976d2", textDecoration: "none" }}
        >
          View
        </a>
      ),
    },
    {
      field: "cover_letter",
      headerName: "Cover Letter",
      flex: 1.5,
      renderCell: (params) =>
        params.value ? params.value.substring(0, 50) + "..." : "-",
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 180,
      renderCell: (params) => (
        <>
          <Button
            variant="outlined"
            color="success"
            size="small"
            onClick={() => handleStatusChange(params.row.id, "Selected")}
          >
            Select
          </Button>
          <Button
            variant="outlined"
            color="error"
            size="small"
            sx={{ ml: 1 }}
            onClick={() => handleStatusChange(params.row.id, "Rejected")}
          >
            Reject
          </Button>
        </>
      ),
    },
  ];

  return (
    <MiniDrawer>
      <CssBaseline />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 1, sm: 4 },
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f9fafc",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 3,
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{ fontWeight: 600, color: "#2d3a4a" }}
          >
            Applications
          </Typography>

          {/* Job Filter Dropdown */}
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Filter by Job</InputLabel>
            <Select
              value={selectedJob}
              label="Filter by Job"
              onChange={(e) => setSelectedJob(e.target.value)}
            >
              <MenuItem value="all">All Jobs</MenuItem>
              {jobs.map((job) => (
                <MenuItem key={job.job_id} value={job.job_id}>
                  {job.job_title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Applications DataGrid */}
        <Box sx={{ width: "100%" }}>
          <DataGrid
            rows={applications}
            columns={columns}
            initialState={{
              pagination: { paginationModel: { pageSize: 5 } },
            }}
            pageSizeOptions={[5]}
            disableRowSelectionOnClick
            autoHeight
            sx={{
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#f0f4fa",
                fontWeight: "bold",
              },
              "& .MuiDataGrid-cell": {
                fontSize: "1rem",
              },
              "& .MuiDataGrid-footerContainer": {
                backgroundColor: "#f0f4fa",
              },
              border: "none",
            }}
          />
        </Box>
      </Box>
    </MiniDrawer>
  );
}
