import { doc, updateDoc } from "firebase/firestore";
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
      });
    } catch (err) {
      console.error("Assignment failed", err);
    }
  };

  return (
    <select value={currentAssignedTo || ""} onChange={handleAssign}>
      <option value="">Assign Department</option>
      {DEPARTMENTS.map((dept) => (
        <option key={dept} value={dept}>
          {dept}
        </option>
      ))}
    </select>
  );
}

export default AssignIssue;
