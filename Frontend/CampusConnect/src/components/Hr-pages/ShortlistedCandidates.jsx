import React, { useState, useEffect } from "react";
import api from "../../Api";
import { Box, Typography, CssBaseline } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import MiniDrawer from "../../components/Drawer"; // ✅ Reuse your existing MiniDrawer
import "../../App.css";

export default function DataGridDemo() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const id = user?.id;
    if (!id) {
      console.error("No user ID found in localStorage.");
      return;
    }

    api
      .get(`/getShortlistedCandidates/${id}`)
      .then((response) => {
        console.log("Shortlisted Candidates:", response.data);
        const formattedRows = response.data.map((row) => ({
          id: row.application_id,
          student_name: row.student_name,
          job_title: row.job_title,
          email: row.email,
          resume_url: row.resume_url,
          comments: row.comments || "-", // safe fallback
        }));
        setRows(formattedRows);
      })
      .catch((error) => {
        console.error("Error fetching job listings:", error);
      });
  }, [user?.id]);

  const columns = [
    { field: "student_name", headerName: "Student Name", flex: 1 },
    { field: "job_title", headerName: "Job Title", flex: 1.5 },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "resume_url",
      headerName: "Resume",
      width: 130,
      renderCell: (params) =>
        params.value ? (
          <a
            href={params.value}
            target="_blank"
            rel="noreferrer"
            style={{ color: "#1976d2", textDecoration: "none" }}
          >
            View
          </a>
        ) : (
          "-"
        ),
    },
    {
      field: "comments",
      headerName: "Comments",
      flex: 1,
      renderCell: (params) =>
        params.value?.length > 40
          ? `${params.value.substring(0, 40)}...`
          : params.value,
    },
  ];

  // Filter rows based on search
  const filteredRows = rows.filter((row) => {
    const s = search.toLowerCase();
    return (
      row.student_name?.toLowerCase().includes(s) ||
      row.job_title?.toLowerCase().includes(s) ||
      row.email?.toLowerCase().includes(s)
    );
  });

  return (
    <MiniDrawer>
      <CssBaseline />
      <Box
        sx={{
          flexGrow: 1,
          p: { xs: 1, sm: 4 },
          minHeight: "100vh",
          backgroundColor: "#f9fafc",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: 600, color: "#2d3a4a", mb: 3 }}
        >
          Shortlisted Candidates
        </Typography>

        {/* Search Input */}
        <Box sx={{ mb: 2, width: "100%", maxWidth: 400 }}>
          <input
            type="text"
            placeholder="Search by Student Name, Job Title, or Email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              fontSize: "1rem",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </Box>

        {/* DataGrid */}
        <Box sx={{ width: "100%" }}>
          <DataGrid
            rows={filteredRows}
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
