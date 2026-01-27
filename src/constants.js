// Firestore Collection: issues
// {
//   category: "Water | Power | Safety | Medical | Internet",
//   severity: "Low | Medium | Critical",
//   description: "string",
//   location: "string",
//   status: "Open | In Progress | Resolved",
//   assignedTo: "Electrical | Plumbing | Security | null",
//   reportedAt: timestamp,
//   resolvedAt: timestamp | null,
//   feedback: "Satisfied | Not Satisfied | null"
// }

export const CATEGORIES = ["Water", "Power", "Safety", "Medical", "Internet"];
export const SEVERITIES = ["Low", "Medium", "Critical"];
export const DEPARTMENTS = ["Electrical", "Plumbing", "Security"];
