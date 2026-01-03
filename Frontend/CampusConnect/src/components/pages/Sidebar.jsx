import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";

export default function Sidebar({ user_type }) {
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
    <aside className="sidebar">
      <h2>{user_type === "student" ? "StudentDashboard" : "Hr Dashboard"}</h2>
      <nav>
        <ul>
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
              Dashboard
            </NavLink>
          </li>

          {/* Student Sidebar */}
          {user_type === "student" && (
            <>
              <li>Job Listings</li>
              <li>My Applications</li>
              <li>Interviewswheni</li>
              <li>Offers</li>
              <li>Profile</li>
              <li>Settings</li>
               <li>
                <button onClick={handleLogout} className="sidebar-link logout-btn">
                  Logout
                </button>
              </li>
            </>
          )}

          {/* HR Sidebar */}
          {user_type === "hr" && (
            <>
              <li>
                <NavLink to="/hr/Job-form" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                  Post a Job
                </NavLink>
              </li>
              <li>
                <NavLink to="/hr/job-listing" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                  Job Listings
                </NavLink>
              </li>
              <li>
                <NavLink to="/hr/applications" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                  Applications
                </NavLink>
              </li>
              <li>
                <NavLink to="/hr/shortlisted-candidates" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                  Shortlisted Candidates
                </NavLink>
              </li>
                <li>
                <NavLink to="/hr/position-status" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                 PostionStatus
                </NavLink>
              </li>
              <li>
                <button onClick={handleLogout} className="sidebar-link logout-btn">
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>
    </aside>
  );
}
