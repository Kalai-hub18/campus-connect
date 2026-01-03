import React, { useEffect, useState } from "react";
import "../../assets/Dashboard.css"; // Create this for custom styles or use App.css
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api, { baseURL } from '../../Api';
import MiniDrawer from "../../components/Drawer";
import { Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Box } from '@mui/material';
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";

export default function Dashboard() {
  const [jobCount, setJobCount] = useState(0);
  const [applicationCounts, setApplicationCounts] = useState({
    pending: 0,
    selected: 0,
    rejected: 0,
    total: 0
  });
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const [isUpdateCompanyOpen, setIsUpdateCompanyOpen] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  const id = user?.id;
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { token, isLoggedIn } = useSelector(state => state.auth);

  // Fetch all necessary data
  useEffect(() => {
    if (!id) return;

    // 1. Fetch Job Count
    fetch(`${baseURL}Getcount/${id}`)
      .then(res => res.json())
      .then(data => {
        setJobCount(data.count.job_count || 0);
      })
      .catch(err => console.error("Failed to fetch job count:", err));

    // 2. Fetch Applications (for counts and list)
    api.get(`/getAllApplications/${id}`)
      .then(res => {
        if (res.data.status === 'success') {
          if (res.data.counts) {
            setApplicationCounts(res.data.counts);
          }
          if (res.data.data) {
            setApplications(res.data.data);
          }
        }
      })
      .catch(err => console.error("Failed to fetch application counts:", err));

    // 3. Fetch Real Jobs for the Table
    api.get(`/getJobsById/${id}`)
      .then(res => {
        if (res.data.status === 'success') {
          setJobs(res.data.data);
        }
      })
      .catch(err => console.error("Failed to fetch jobs:", err));

  }, [id]);

  // Helper: Count applicants per job
  const getApplicantCount = (jobId) => {
    return applications.filter(app => app.job_id === jobId).length;
  };

  const handleUpdateCompany = async () => {
    if (!companyName.trim()) return;

    setIsUpdating(true);
    try {
      // user_id is passed as the param based on previous context, verify endpoint if needed
      const response = await api.post(`/updateCompanyName/${id}`, {
        company_name: companyName
      });

      if (response.data.status === 'success') {
        const updatedUser = { ...user, company_name: companyName };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        Swal.fire({
          icon: 'success',
          title: 'Updated!',
          text: 'Company name has been updated successfully',
          timer: 1500
        });
        setIsUpdateCompanyOpen(false);
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to update company name. Please try again.'
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to logout?",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, logout!',
      cancelButtonText: 'Cancel'
    })
      .then((result) => {
        if (result.isConfirmed) {
          dispatch(logout());
          localStorage.removeItem("user");
          localStorage.removeItem("token");
          Swal.fire('Logged out!', 'You have been successfully logged out.', 'success')
            .then(() => navigate("/"));
        }
      });
  };

  // derived recent activities from applications (Mock logic for now using real app data if available, else static)
  // We can just show the last 5 applications as "Recent Activity"
  const recentActivities = applications.slice(0, 5).map(app => ({
    type: 'info',
    text: `New application for ${app.job_title}`,
    date: new Date(app.applied_at || Date.now()).toLocaleDateString()
  }));

  // Pipeline Data for the Chart (Simple CSS implementation)
  const maxVal = Math.max(applicationCounts.total, 1);
  const getWidth = (val) => `${(val / maxVal) * 100}%`;

  return (
    <MiniDrawer>
      <div className="dashboard-container">
        <main className="main-content">
          <header>
            <div>
              <h1>Welcome back, {`${user?.first_name} ${user?.last_name}` || 'HR Manager'}</h1>
              {user?.company_name ? (
                <Typography variant="subtitle1" sx={{ color: '#64748b', mt: 1 }}>
                  {user.company_name}
                </Typography>
              ) : (
                <Button
                  variant="text"
                  size="small"
                  onClick={() => setIsUpdateCompanyOpen(true)}
                  sx={{ mt: 1, textTransform: 'none', color: '#3b82f6' }}
                >
                  + Add your company name
                </Button>
              )}
            </div>
          </header>

          {/* Stats Cards */}
          <section className="stats-cards">
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon jobs-icon">📋</div>
              </div>
              <div className="stat-value">{jobCount}</div>
              <div className="stat-label">Active Jobs</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon applications-icon">📥</div>
              </div>
              <div className="stat-value">{applicationCounts.total}</div>
              <div className="stat-label">Total Applications</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon interviews-icon">✅</div>
              </div>
              <div className="stat-value">{applicationCounts.selected}</div>
              <div className="stat-label">Shortlisted</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon hired-icon">❌</div>
              </div>
              <div className="stat-value">{applicationCounts.rejected}</div>
              <div className="stat-label">Rejected</div>
            </div>
          </section>

          {/* Charts & Actions Grid */}
          <section className="charts-grid">
            <div className="chart-card">
              <div className="chart-header">
                <h3 className="chart-title">Hiring Pipeline</h3>
              </div>
              <div style={{ padding: '20px' }}>
                <div className="pipeline-item animate-slide-in" style={{ animationDelay: '0.1s' }}>
                  <div className="pipeline-header">
                    <span>Applied</span>
                    <span className="pipeline-count">{applicationCounts.total}</span>
                  </div>
                  <div className="pipeline-bar-bg">
                    <div
                      className="pipeline-bar-fill pipeline-bar-blue"
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                </div>

                <div className="pipeline-item animate-slide-in" style={{ animationDelay: '0.2s' }}>
                  <div className="pipeline-header">
                    <span>Shortlisted</span>
                    <span className="pipeline-count">{applicationCounts.selected}</span>
                  </div>
                  <div className="pipeline-bar-bg">
                    <div
                      className="pipeline-bar-fill pipeline-bar-green"
                      style={{ width: getWidth(applicationCounts.selected) }}
                    ></div>
                  </div>
                </div>

                <div className="pipeline-item animate-slide-in" style={{ animationDelay: '0.3s' }}>
                  <div className="pipeline-header">
                    <span>Rejected</span>
                    <span className="pipeline-count">{applicationCounts.rejected}</span>
                  </div>
                  <div className="pipeline-bar-bg">
                    <div
                      className="pipeline-bar-fill pipeline-bar-red"
                      style={{ width: getWidth(applicationCounts.rejected) }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <h3 className="chart-title">Quick Actions</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button onClick={() => navigate('/hr/job-form')} style={{
                  padding: '12px',
                  background: '#0284c7',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}>
                  + Create New Job Posting
                </button>
                <button onClick={() => navigate('/hr/applications')} style={{
                  padding: '12px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  color: '#334155'
                }}>
                  View All Applications
                </button>
                <button onClick={() => navigate('/hr/job-listing')} style={{
                  padding: '12px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  color: '#334155'
                }}>
                  Manage Jobs
                </button>
              </div>
            </div>
          </section>

          {/* Tables Section */}
          <section className="tables-section">
            <div className="table-card">
              <h3>Your Active Jobs</h3>
              {jobs.length > 0 ? (
                <table className="jobs-table">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Department</th>
                      <th>Applicants</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => (
                      <tr key={job.job_id}>
                        <td style={{ fontWeight: 500 }}>{job.job_title}</td>
                        <td>{job.department}</td>
                        {/* We use the helper to count applicants for this job from the full application list */}
                        <td>{getApplicantCount(job.job_id)}</td>
                        <td>
                          <span className="status-badge status-open">
                            Active
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => navigate(`/hr/job-listing`)}
                            style={{
                              padding: '6px 12px',
                              background: 'transparent',
                              border: '1px solid #e2e8f0',
                              borderRadius: '6px',
                              cursor: 'pointer'
                            }}
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>
                  <p>No active jobs found.</p>
                  <Button variant="outlined" onClick={() => navigate('/hr/job-form')}>Post a Job</Button>
                </div>
              )}
            </div>

            <div className="table-card">
              <h3>Recent Applications</h3>
              {recentActivities.length > 0 ? (
                <div className="activities-list">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="activity-item">
                      <div className={`activity-icon icon-info`}>
                        ℹ
                      </div>
                      <div className="activity-content">
                        <div className="activity-text">{activity.text}</div>
                        <div className="activity-time">{activity.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>
                  No recent activity.
                </div>
              )}
            </div>
          </section>
        </main>
      </div>

      <Dialog
        open={isUpdateCompanyOpen}
        onClose={() => setIsUpdateCompanyOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Update Company Name</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Company Name"
            type="text"
            fullWidth
            variant="outlined"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsUpdateCompanyOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleUpdateCompany}
            color="primary"
            variant="contained"
            disabled={isUpdating || !companyName.trim()}
          >
            {isUpdating ? 'Updating...' : 'Update'}
          </Button>
        </DialogActions>
      </Dialog>
    </MiniDrawer>
  );
}
