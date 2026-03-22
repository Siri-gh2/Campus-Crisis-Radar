import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { DEPARTMENTS } from "../../constants";

function AssignIssue({ issueId, currentAssignedTo }) {
  const handleAssign = async (e) => {
    const department = e.target.value;

    if (!department) return;

    try {
      const issueRef = doc(db, "issues", issueId);
      await updateDoc(issueRef, {
        assignedTo: department,
        status: "In Progress",
        assignedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Assignment failed", err);
    }
  };

  return (
    <div style={{ marginTop: "12px" }}>
      <label
        style={{
          fontSize: "13px",
          fontWeight: "500",
          display: "block",
          marginBottom: "6px",
          color: "#374151",
        }}
      >
        Assign Department
      </label>

      <select
        value={currentAssignedTo || ""}
        onChange={handleAssign}
        style={{
          width: "100%",
          padding: "8px 10px",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
          fontSize: "13px",
          backgroundColor: "#ffffff",
          cursor: "pointer",
        }}
      >
        <option value="">Select Department</option>
        {DEPARTMENTS.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      {currentAssignedTo && (
        <p
          style={{
            fontSize: "12px",
            marginTop: "6px",
            color: "#16a34a",
          }}
        >
          Assigned to: {currentAssignedTo}
        </p>
      )}
    </div>
  );
}

export default AssignIssue;
