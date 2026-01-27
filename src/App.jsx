import { Routes, Route } from "react-router-dom";

import ToggleView from "./components/ToggleView";
import ReportForm from "./components/student/ReportForm";
import IssueList from "./components/common/IssueList";
import EmployeeDashboard from "./components/employee/EmployeeDashboard";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🚨 Campus Crisis Radar</h1>

      <Routes>
        <Route path="/" element={<ToggleView />} />

        {/* Student */}
        <Route
  path="/student"
  element={
    <>
      <h2>Student Dashboard</h2>
      <ReportForm />
      <h3>My Issue Status</h3>
      <IssueList />
    </>
  }
/>


        {/* Admin */}
        <Route
          path="/admin"
          element={
            <>
              <h2>Admin Dashboard</h2>
              <IssueList />
            </>
          }
        />

        {/* Employee */}
        <Route
          path="/employee"
          element={
            <>
              <h2>Employee Dashboard</h2>
              <EmployeeDashboard />
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
