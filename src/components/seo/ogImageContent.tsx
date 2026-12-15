export function ogImageElement() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#f8fafc",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "56px",
            height: "56px",
            borderRadius: "14px",
            background: "#0d9488",
          }}
        />
        <div style={{ display: "flex", fontSize: 40, color: "#0f766e", fontWeight: 700 }}>
          Easy Time Off
        </div>
      </div>
      <div
        style={{
          display: "flex",
          marginTop: "56px",
          fontSize: 64,
          fontWeight: 700,
          color: "#0f172a",
          lineHeight: 1.15,
        }}
      >
        Leave management for small teams
      </div>
      <div
        style={{
          display: "flex",
          marginTop: "28px",
          fontSize: 32,
          color: "#475569",
        }}
      >
        Track PTO accrual, approve time off, and see every balance in one place.
      </div>
    </div>
  );
}
