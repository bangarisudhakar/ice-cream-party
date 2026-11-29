
"use client";

export default function Error({ error, reset }) {
  return (
    <div className="page-section container">
      <div
        className="panel"
        style={{
          textAlign: "center",
          padding: "50px",
        }}
      >
        <h1>Oops! Something went wrong.</h1>

        <p>
          We couldn't load this page. Please try again.
        </p>

        <button
          className="button button-dark"
          onClick={() => reset()}
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
