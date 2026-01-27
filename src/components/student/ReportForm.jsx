import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { CATEGORIES, SEVERITIES } from "../../constants";

function ReportForm() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [severity, setSeverity] = useState(SEVERITIES[0]);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!location || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "issues"), {
        category,
        severity,
        location,
        description,
        status: "Open",
        assignedTo: null,
        feedback: null,
        reportedAt: serverTimestamp(),
        resolvedAt: null,
      });

      setLocation("");
      setDescription("");
      alert("Issue reported successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
      <h2>Report an Issue</h2>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
        {SEVERITIES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Location (e.g. Block A Hostel)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <textarea
        placeholder="Describe the issue"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Issue"}
      </button>
    </form>
  );
}

export default ReportForm;
