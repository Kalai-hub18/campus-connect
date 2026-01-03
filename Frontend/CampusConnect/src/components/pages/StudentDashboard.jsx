import React from "react";
import "../../assets/StudentJobDashboard.css"; // Create this for custom styles or use App.css
import Sidebar from "../pages/Sidebar";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../store/authSlice";
import Swal from "sweetalert2";


const stats = [
  { label: "Jobs Applied", value: 7, icon: "📝", change: "+1 this week" },
  { label: "Applications in Review", value: 3, icon: "🔍", change: "Awaiting response" },
  { label: "Interviews Scheduled", value: 2, icon: "📅", change: "1 this week" },
  { label: "Offers Received", value: 1, icon: "🎉", change: "Congrats!" },
];

const applications = [
  {
    jobTitle: "Frontend Developer Intern",
    company: "Tech Solutions",
    status: "In Review",
    appliedDate: "2024-06-01",
    interview: "Not Scheduled",
  },
  {
    jobTitle: "UI/UX Designer",
    company: "Creative Minds",
    status: "Interview Scheduled",
    appliedDate: "2024-05-28",
    interview: "2024-06-10",
  },
  {
    jobTitle: "Marketing Assistant",
    company: "MarketPro",
    status: "Offer Received",
    appliedDate: "2024-05-20",
    interview: "2024-05-25",
  },
];

const activities = [
  { type: "success", text: "Received offer from MarketPro", date: "Today, 10:00 AM" },
  { type: "info", text: "Interview scheduled with Creative Minds", date: "Yesterday, 3:00 PM" },
  { type: "warning", text: "Application in review at Tech Solutions", date: "2 days ago" },
  { type: "danger", text: "Application rejected by DataCorp", date: "Last week" },
];

export default function StudentJobDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to logout?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(logout());
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        Swal.fire("Logged out!", "You have been successfully logged out.", "success").then(() => {
          navigate("/");
        });
      }
    });
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
 <Sidebar user_type={user?.user_type} handleLogout={handleLogout}  />

      {/* Main Content */}
      <main className="main-content">
        <header>
          <h1>Dashboard</h1>
          <input type="search" placeholder="Search jobs..." />
        </header>

        {/* Stats Cards */}
        <section className="stats-cards">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className="icon">{stat.icon}</div>
              <div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-change">{stat.change}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Graphs (Mocked as boxes) */}
        <section className="graphs">
          <div className="graph-card">
            <h3>Job Post Views</h3>
            <div className="graph-placeholder">[Graph Here]</div>
            <small>Last 7 days</small>
          </div>
          <div className="graph-card">
            <h3>Application Status Trend</h3>
            <div className="graph-placeholder">[Graph Here]</div>
            <small>Last 7 days</small>
          </div>
          <div className="graph-card">
            <h3>Applications Completed</h3>
            <div className="graph-placeholder">[Graph Here]</div>
            <small>Updated just now</small>
          </div>
        </section>

        {/* Applications and Activities */}
        <section className="tables-section">
          <div className="table-card">
            <h3>Active Applications</h3>
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                  <th>Interview</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.jobTitle + app.company}>
                    <td>{app.jobTitle}</td>
                    <td>{app.company}</td>
                    <td>{app.status}</td>
                    <td>{app.appliedDate}</td>
                    <td>{app.interview}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-card">
            <h3>Recent Job Activities</h3>
            <ul className="activities-list">
              {activities.map((act, idx) => (
                <li key={idx} className={act.type}>
                  <span>{act.text}</span>
                  <small>{act.date}</small>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
