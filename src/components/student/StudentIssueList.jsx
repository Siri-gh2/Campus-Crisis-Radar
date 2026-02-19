import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";

function StudentIssueList() {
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
    <div style={{ marginTop: "30px" }}>
      <h3>Your Reported Issues</h3>

      {issues.length === 0 && (
        <p>You haven’t reported any issues yet.</p>
      )}

      {issues.map((issue) => (
        <div
          key={issue.id}
          style={{
            border: "1px solid #ddd",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "6px",
          }}
        >
          <strong>{issue.category}</strong>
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
        </div>
      ))}
    </div>
  );
}

export default StudentIssueList;
