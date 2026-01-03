import React, { useState } from 'react';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import api from '../../Api';

export default function EditJobModal({ job, onClose, onSave }) {
  const [form, setForm] = useState({ ...job });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/updateJobById/${job.job_id}`, form);
      onSave(form);
    } catch (error) {
      alert('Failed to update job');
    }
  };

  return (
    <Modal open={!!job} onClose={onClose}>
      <Box sx={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)', bgcolor: 'background.paper',
        boxShadow: 24, p: 4, minWidth: 300
      }}>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Job Title"
            name="job_title"
            value={form.job_title}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Location"
            name="location"
            value={form.location}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Department"
            name="department"
            value={form.department}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Job Type"
            name="job_type"
            value={form.job_type}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Vacancies"
            name="vacancies"
            value={form.vacancies}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Salary"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button onClick={onClose} sx={{ mr: 1 }}>Cancel</Button>
            <Button type="submit" variant="contained">Save</Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
} 