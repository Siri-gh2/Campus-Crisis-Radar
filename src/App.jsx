import ReportForm from "./components/ReportForm";
import IssueList from "./components/IssueList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🚨 Campus Crisis Radar</h1>
      <ReportForm />
      <IssueList />
    </div>
  );
}

export default App;
