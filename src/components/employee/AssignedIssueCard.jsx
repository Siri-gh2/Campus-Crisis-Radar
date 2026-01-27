import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";

function AssignedIssueCard({ issue }) {
  const resolveIssue = async () => {
    try {
      await updateDoc(doc(db, "issues", issue.id), {
        status: "Resolved",
        resolvedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Failed to resolve issue", err);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #aaa",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "6px",
      }}
    >
      <strong>{issue.category}</strong> — {issue.severity}
      <p>{issue.description}</p>
      <p>📍 {issue.location}</p>
      <p>Status: {issue.status}</p>

      {issue.status !== "Resolved" && (
        <button onClick={resolveIssue}>Mark as Resolved</button>
      )}
    </div>
  );
}

export default AssignedIssueCard;
