export default function Dashboard() {
  return (
    <div
      style={{
        flex: 1,
        padding: "40px",
        color: "white",
      }}
    >
      <h1>Welcome to AKOS</h1>

      <p>Artificial Knowledge Operating System</p>

      <br />

      <input
        placeholder="Ask anything..."
        style={{
          width: "500px",
          padding: "15px",
          background: "#1e293b",
          color: "white",
          border: "1px solid gray",
          borderRadius: "8px",
        }}
      />

      <br />
      <br />

      <button
        style={{
          padding: "12px 25px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Ask AI
      </button>
    </div>
  );
}