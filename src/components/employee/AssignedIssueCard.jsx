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

  const getStatusColor = () => {
    if (issue.status === "Resolved") return "#16a34a";
    if (issue.status === "In Progress") return "#f59e0b";
    return "#dc2626";
  };

  // Format Firestore timestamp safely
  const formatDate = (timestamp) => {
    if (!timestamp || !timestamp.toDate) return "—";
    return timestamp.toDate().toLocaleString();
  };

  // Calculate resolution duration
  const getResolutionTime = () => {
    if (
      !issue.reportedAt ||
      !issue.resolvedAt ||
      !issue.reportedAt.toDate ||
      !issue.resolvedAt.toDate
    )
      return null;

    const diff =
      issue.resolvedAt.toDate() - issue.reportedAt.toDate();

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);

    if (hours > 0) {
      return `${hours} hr ${minutes % 60} min`;
    }
    return `${minutes} min`;
  };

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "14px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
        marginBottom: "20px",
        borderLeft: `5px solid ${getStatusColor()}`,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <strong style={{ fontSize: "16px" }}>
          {issue.category}
        </strong>

        <span
          style={{
            fontSize: "13px",
            fontWeight: "600",
            color: getStatusColor(),
          }}
        >
          {issue.status}
        </span>
      </div>

      {/* Severity */}
      <p
        style={{
          fontSize: "13px",
          marginBottom: "8px",
          color:
            issue.severity === "Critical"
              ? "#dc2626"
              : issue.severity === "Medium"
              ? "#f59e0b"
              : "#16a34a",
          fontWeight: "500",
        }}
      >
        Severity: {issue.severity}
      </p>

      {/* Description */}
      <p style={{ marginBottom: "8px", color: "#374151" }}>
        {issue.description}
      </p>

      {/* Location */}
      <p style={{ fontSize: "13px", color: "#6b7280" }}>
        📍 {issue.location}
      </p>

      {/* Reported Time */}
      <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "6px" }}>
        Reported: {formatDate(issue.reportedAt)}
      </p>

      {/* Resolved Time */}
      {issue.resolvedAt && (
        <p style={{ fontSize: "12px", color: "#6b7280" }}>
          Resolved: {formatDate(issue.resolvedAt)}
        </p>
      )}

      {/* Resolution Duration */}
      {getResolutionTime() && (
        <p
          style={{
            fontSize: "12px",
            color: "#16a34a",
            fontWeight: "600",
          }}
        >
          Resolution Time: {getResolutionTime()}
        </p>
      )}

      {/* Action */}
      {issue.status !== "Resolved" && (
        <button
          onClick={resolveIssue}
          style={{
            marginTop: "15px",
            padding: "10px 14px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: "500",
            transition: "0.2s ease",
          }}
        >
          Mark as Resolved
        </button>
      )}
    </div>
  );
}

export default AssignedIssueCard;

