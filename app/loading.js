

export default function Loading() {
  return (
    <div className="page-section container">
      <div
        className="panel"
        style={{
          textAlign: "center",
          padding: "50px",
        }}
      >
        <h2>Preparing your sweet experience...</h2>
        <p>Please wait while the page loads.</p>

        <div
          style={{
            width: "40px",
            height: "40px",
            border: "4px solid #f3d6df",
            borderTop: "4px solid #d45b83",
            borderRadius: "50%",
            margin: "20px auto",
            animation: "spin 1s linear infinite",
          }}
        />
      </div>
    </div>
  );
}