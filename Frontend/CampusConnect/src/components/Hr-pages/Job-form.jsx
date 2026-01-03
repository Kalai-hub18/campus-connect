import React, { useState } from "react";
import api from "../../Api";
import Box from '@mui/material/Box';
import { CssBaseline, Paper, TextField, Button, Grid, Typography } from '@mui/material';
import MiniDrawer from '../Drawer';
import Swal from "sweetalert2";


function JobForm() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [form, setForm] = useState({
    title: "",
    department: "",
    // company_name:"",
    jobType: "",
    jobLocation: "",
    jobDescription: "",
    jobSalary: "",
    vacancies: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const hr_id = user?.id;
    const data = {
      hr_id,
      job_title: form.title,
      department: form.department,
      // company_name: form.company_name,
      job_type: form.jobType,
      location: form.jobLocation,
      description: form.jobDescription,
      salary: form.jobSalary,
      vacancies: form.vacancies,
    };
    try {
      const response = await api.post("/createJob", data);
      if (response.data.status === "success") {
        Swal.fire({
          text: "Job Created Successfully!",
          icon: "success",
          timer: 1000,
        });
        setForm({
          title: "",
          department: "",
          company_name: "",
          jobType: "",
          jobLocation: "",
          jobDescription: "",
          jobSalary: "",
          vacancies: "",
        });
      } else {
        alert("Error: " + (response.data.message || "Unknown error"));
      }
    } catch (error) {
      console.error("API error:", error);
      alert("Error creating job");
    }
  };

  return (
    <MiniDrawer>
      <CssBaseline />
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 1, sm: 4 }, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: '#2d3a4a', mb: 3 }}>
          Create a Job Posting
        </Typography>
        <Paper elevation={3} sx={{ p: 4, mx: 'auto', width: '100%' }}>
          <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
            Fill out the details below to create a new job listing
          </Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={4}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Job Title"
                  name="title"
                  fullWidth
                  required
                  value={form.title}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Department"
                  name="department"
                  fullWidth
                  required
                  value={form.department}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Job Type"
                  name="jobType"
                  fullWidth
                  required
                  value={form.jobType}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Job Location"
                  name="jobLocation"
                  fullWidth
                  required
                  value={form.jobLocation}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Job Salary"
                  name="jobSalary"
                  fullWidth
                  required
                  value={form.jobSalary}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Vacancies"
                  name="vacancies"
                  fullWidth
                  required
                  value={form.vacancies}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Job Description"
                  name="jobDescription"
                  multiline
                  rows={6}
                  maxRows={10}
                  fullWidth
                  required
                  value={form.jobDescription}
                  onChange={handleChange}
                  sx={{
                    '& .MuiInputBase-root': {
                      overflowY: 'auto'
                    }
                  }}
                />
              </Grid>
            </Grid>
            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Button variant="contained" color="primary" type="submit">
                Create Job
              </Button>
            </Box>
          </form>
        </Paper>
      </Box>
    </MiniDrawer>
  );
}

export default JobForm;
