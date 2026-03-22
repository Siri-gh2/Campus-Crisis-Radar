import StatusBadge from "./StatusBadge";
import SeverityBadge from "./SeverityBadge";
import {
  formatRelativeTime,
  calculateResolutionTime,
} from "../../utils";

function IssueCard({ issue, children }) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "22px",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        marginBottom: "20px",
        borderLeft:
          issue.status === "Resolved"
            ? "5px solid #16a34a"
            : issue.status === "In Progress"
            ? "5px solid #f59e0b"
            : "5px solid #dc2626",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h4 style={{ margin: 0 }}>{issue.category}</h4>
        <StatusBadge status={issue.status} />
      </div>

      {/* Severity */}
      <div style={{ marginTop: "6px" }}>
        <SeverityBadge severity={issue.severity} />
      </div>

      {/* Description */}
      <p style={{ marginTop: "10px", color: "#374151" }}>
        {issue.description}
      </p>

      {/* Location */}
      <p style={{ fontSize: "13px", color: "#6b7280" }}>
        📍 {issue.location}
      </p>

      {/* Assignment */}
      {issue.assignedTo && (
        <p style={{ fontSize: "13px", marginTop: "6px" }}>
          Assigned to: <strong>{issue.assignedTo}</strong>
        </p>
      )}

      {/* Minimal Time Metadata */}
      <div
        style={{
          marginTop: "10px",
          fontSize: "12px",
          color: "#6b7280",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {issue.reportedAt && (
          <span>
            Reported {formatRelativeTime(issue.reportedAt)}
          </span>
        )}

        {issue.status === "Resolved" &&
          issue.reportedAt &&
          issue.resolvedAt && (
            <span
              style={{
                color: "#16a34a",
                fontWeight: "600",
              }}
            >
              Resolved in{" "}
              {calculateResolutionTime(
                issue.reportedAt,
                issue.resolvedAt
              )}
            </span>
          )}
      </div>

      {/* Role-specific actions */}
      {children && (
        <div style={{ marginTop: "15px" }}>
          {children}
        </div>
      )}
    </div>
  );
}

export default IssueCard;
