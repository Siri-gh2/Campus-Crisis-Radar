import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";
import IssueCard from "../common/IssueCard";
import AssignIssue from "./AssignIssue";

function AdminIssueList() {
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
    <div style={{ marginTop: "20px" }}>
      <h3 style={{ marginBottom: "20px" }}>
        🛠 Admin Issue Management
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
          No issues reported yet.
        </div>
      ) : (
        issues.map((issue) => (
          <IssueCard key={issue.id} issue={issue}>
            <AssignIssue
              issueId={issue.id}
              currentAssignedTo={issue.assignedTo}
            />
          </IssueCard>
        ))
      )}
    </div>
  );
}

export default AdminIssueList;
