import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Login from './components/pages/Login'
import Signup from './components/Signup'
import Dashboard from './components/pages/Dashboard'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ForgotPassword from './components/pages/ForgotPassword'
import StudentDashboard from './components/pages/StudentDashboard'
import JobForm from './components/Hr-pages/Job-form'
import JobListing from './components/Hr-pages/Job-listing'
import ResetPassword from './components/pages/ResetPassword'
import Applications from './components/Hr-pages/Applications'
import ShortlistedCandidates from './components/Hr-pages/ShortlistedCandidates'
import PositionStatus from './components/Hr-pages/PositionStatus' 
// import RecentActivities from './components/Hr-pages/RecentActivities'
import drawer from './components/Drawer'
// import PasswordResetSuccess from './components/pages/PasswordResetSuccess'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/student-dashboard" element={<StudentDashboard/>} />
        <Route path="/hr/job-form" element={<JobForm/>} />
        <Route path="/hr/job-listing" element={<JobListing/>} />
        <Route path="/hr/applications"element={<Applications/>}/>
        <Route path='/hr/shortlisted-candidates' element={<ShortlistedCandidates/>}/>
        <Route path='/hr/position-status' element={<PositionStatus/>}/>
        {/* <Route path='/hr/recent-activities' element={<RecentActivities/>}/> */}
        <Route path="/ForgotPassword" element={<ForgotPassword/>}/>
        <Route path="/reset-password" element={<ResetPassword/>}/>
        {/* <Route path="/password-reset-success" element={<PasswordResetSuccess/>}/> */}
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
