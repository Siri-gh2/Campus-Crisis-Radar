import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db } from "../../firebase";
import AssignedIssueCard from "./AssignedIssueCard";

function EmployeeDashboard() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "issues"),
      where("assignedTo", "!=", null),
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
    <div style={{ marginTop: "20px" }}>
      <h3 style={{ marginBottom: "20px" }}>
        📋 Assigned Tasks
      </h3>

      {issues.length === 0 ? (
        <div
          style={{
            padding: "30px",
            background: "#f9fafb",
            borderRadius: "12px",
            textAlign: "center",
            color: "#6b7280",
          }}
        >
          No assigned issues yet.
        </div>
      ) : (
        issues.map((issue) => (
          <AssignedIssueCard key={issue.id} issue={issue} />
        ))
      )}
    </div>
  );
}

export default EmployeeDashboard;
