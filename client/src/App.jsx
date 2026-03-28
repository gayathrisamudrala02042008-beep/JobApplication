import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import JobList from './pages/JobList.jsx';
import JobDetails from './pages/JobDetails.jsx';
import ApplyJob from './pages/ApplyJob.jsx';
import MyApplications from './pages/MyApplications.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminApplications from './pages/AdminApplications.jsx';
import Success from './pages/Success.jsx';
/*RequireAuth
It is a Route Protection Component.
It protects pages like:
JobList
JobDetails
ApplyJob
MyApplications
So only logged-in users can access them.*/
function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation(); //useLocation() gets current URL.
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;  /*replace means don't keep protected page in browser history So user cannot press back button and access it.*/
  }
  return children;   /*Show the protected page. when logged in.**state={{ from: location }}- After login, we can send user back to the page they originally wanted.*/
}
/*Why do we pass children?
This is the most important part 👇
Instead of writing separate protection for every page like this.We made a Reusable Wrapper Component ✅

So we can protect ANY page like this:*/

function RequireAdmin({ children }) {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (!isAdmin) {
    return <Navigate to="/joblist" replace />;
  }
  return children;
}

export default function App() {
  const { currentUser } = useAuth();

  return (
    <div className="app-container">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={currentUser ? <Navigate to={currentUser.role === 'Admin' ? '/admin-dashboard' : '/joblist'} /> : <Login />}
          />
          <Route path="/signup" element={<Signup />} />

          {/* User routes */}
          <Route
            path="/joblist"
            element={
              <RequireAuth>
                <JobList />
              </RequireAuth>
            }
          />
          <Route
            path="/job/:id"
            element={
              <RequireAuth>
                <JobDetails />
              </RequireAuth>
            }
          />
          <Route
            path="/apply/:id"
            element={
              <RequireAuth>
                <ApplyJob />
              </RequireAuth>
            }
          />
          <Route
            path="/my-applications"
            element={
              <RequireAuth>
                <MyApplications />
              </RequireAuth>
            }
          />
          <Route
            path="/success"
            element={
              <RequireAuth>
                <Success />
              </RequireAuth>
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin-dashboard"
            element={
              <RequireAdmin>
                <AdminDashboard />
              </RequireAdmin>
            }
          />
          <Route
            path="/view-applications"
            element={
              <RequireAdmin>
                <AdminApplications />
              </RequireAdmin>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
