function StatusBadge({ status }) {
  const getColor = () => {
    switch (status) {
      case "Open":
        return "#dc2626"; // red
      case "In Progress":
        return "#f59e0b"; // yellow
      case "Resolved":
        return "#16a34a"; // green
      default:
        return "#6b7280"; // gray
    }
  };

  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "600",
        backgroundColor: `${getColor()}20`,
        color: getColor(),
      }}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
