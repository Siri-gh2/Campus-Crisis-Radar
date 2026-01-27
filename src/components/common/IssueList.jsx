import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";
import AssignIssue from "../admin/AssignIssue";

function IssueList() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "issues"),
      orderBy("reportedAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setIssues(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div>
      <h2>Live Issues</h2>

      {issues.length === 0 && (
        <p>No issues reported yet.</p>
      )}

      {issues.map((issue) => (
        <div
          key={issue.id}
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "6px",
          }}
        >
          <strong>{issue.category}</strong> — {issue.severity}

          <p>{issue.description}</p>
          <p>📍 {issue.location}</p>

          
            <p>
  Status:{" "}
  <strong
    style={{
      color:
        issue.status === "Resolved"
          ? "green"
          : issue.status === "In Progress"
          ? "orange"
          : "red",
    }}
  >
    {issue.status}
  </strong>
</p>


          {issue.assignedTo && (
            <p>Assigned to: {issue.assignedTo}</p>
          )}

          {/* Admin assignment (only if not resolved) */}
          {issue.status !== "Resolved" && (
            <AssignIssue
              issueId={issue.id}
              currentAssignedTo={issue.assignedTo}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default IssueList;
