import { useNavigate } from "react-router-dom";

function ToggleView() {
  const navigate = useNavigate();

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Select Role</h2>

      <button onClick={() => navigate("/student")}>
        🎓 Student
      </button>

      <button onClick={() => navigate("/admin")}>
        🛠 Admin
      </button>

      <button onClick={() => navigate("/employee")}>
        👷 Employee
      </button>
    </div>
  );
}

export default ToggleView;
