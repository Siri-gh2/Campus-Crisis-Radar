function SeverityBadge({ severity }) {
  const getColor = () => {
    switch (severity) {
      case "Critical":
        return "#dc2626";
      case "Medium":
        return "#f59e0b";
      case "Low":
        return "#16a34a";
      default:
        return "#6b7280";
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
      {severity}
    </span>
  );
}

export default SeverityBadge;
