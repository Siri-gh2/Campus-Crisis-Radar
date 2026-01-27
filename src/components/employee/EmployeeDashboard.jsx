import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../firebase";
import AssignedIssueCard from "./AssignedIssueCard";

function EmployeeDashboard() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "issues"),
      where("assignedTo", "!=", null)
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
      {issues.length === 0 && <p>No assigned issues.</p>}

      {issues.map((issue) => (
        <AssignedIssueCard key={issue.id} issue={issue} />
      ))}
    </div>
  );
}

export default EmployeeDashboard;
