import { useNavigate } from "react-router-dom";

function ToggleView() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef2ff 0%, #f8fafc 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "120px",
      }}
    >
      {/* HERO SECTION */}
      <h1
        style={{
          fontSize: "42px",
          fontWeight: "700",
          marginBottom: "15px",
          animation: "fadeDown 1s ease",
        }}
      >
        🚨 Campus Crisis Radar
      </h1>

      <p
        style={{
          fontSize: "18px",
          color: "#6b7280",
          marginBottom: "60px",
          animation: "fadeDown 1.4s ease",
        }}
      >
        Smart Issue Reporting & Resolution System
      </p>

      {/* CARD SECTION */}
      <div
        style={{
          width: "100%",
          maxWidth: "650px",
          background: "#ffffff",
          padding: "50px 40px",
          borderRadius: "20px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.08)",
          textAlign: "center",
          animation: "fadeUp 1s ease",
        }}
      >
        <h3 style={{ marginBottom: "30px" }}>
          Select Your Role
        </h3>

        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button onClick={() => navigate("/student")} style={roleButton}>
            🎓 Student
          </button>

          <button onClick={() => navigate("/admin")} style={roleButton}>
            🛠 Admin
          </button>

          <button onClick={() => navigate("/employee")} style={roleButton}>
            👷 Employee
          </button>
        </div>
      </div>
    </div>
  );
}

const roleButton = {
  padding: "20px 45px",
  fontSize: "16px",
  borderRadius: "14px",
  border: "1px solid #e5e7eb",
  background: "#f9fafb",
  cursor: "pointer",
  transition: "all 0.3s ease",
  boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
};

export default ToggleView;
