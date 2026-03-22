import { Routes, Route } from "react-router-dom";

import ToggleView from "./components/ToggleView";
import ReportForm from "./components/student/ReportForm";
//import IssueList from "./components/common/IssueList";
import EmployeeDashboard from "./components/employee/EmployeeDashboard";
import StudentIssueList from "./components/student/StudentIssueList";
import AdminIssueList from "./components/admin/AdminIssueList";

function DashboardLayout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          background: "#ffffff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            fontSize: "28px",
          }}
        >
          🚨 Campus Crisis Radar
        </h1>

        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* Landing page (FULL WIDTH, NO BOX) */}
      <Route path="/" element={<ToggleView />} />

      {/* Student */}
      <Route
        path="/student"
        element={
          <DashboardLayout>
            <h2 style={{ marginBottom: "20px", color: "#2563eb" }}>
              🎓 Student Dashboard
            </h2>
            <ReportForm />
            <StudentIssueList />
          </DashboardLayout>
        }
      />

      {/* Admin */}
      <Route
  path="/admin"
  element={
    <DashboardLayout>
      <h2 style={{ marginBottom: "20px", color: "#7c3aed" }}>
        🛠 Admin Control Panel
      </h2>
      <AdminIssueList />
    </DashboardLayout>
  }
/>


      {/* Employee */}
      <Route
        path="/employee"
        element={
          <DashboardLayout>
            <h2 style={{ marginBottom: "20px", color: "#ea580c" }}>
              👷 Employee Dashboard
            </h2>
            <EmployeeDashboard />
          </DashboardLayout>
        }
      />
    </Routes>
  );
}

export default App;
