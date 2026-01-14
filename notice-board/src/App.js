import React, { useState, useEffect } from "react";

const categories = [
  "All Notices",
  "Academic",
  "Events",
  "Examinations",
  "Placements",
  "Hostel",
  "General"
];

export default function App() {
  const [notices, setNotices] = useState([]); // stores backend notices
  const [activeCategory, setActiveCategory] = useState("All Notices");
  const [selectedNotice, setSelectedNotice] = useState(null);

  // Fetch notices from backend on component mount
  useEffect(() => {
    fetch("http://localhost:5000/api/notices")
      .then((res) => res.json())
      .then((data) => setNotices(data))
      .catch((err) => console.error("Failed to fetch notices:", err));
  }, []);

  // Filter notices by category
  const filteredNotices = notices.filter(
    (n) => activeCategory === "All Notices" || n.category === activeCategory
  );

  return (
    <div style={styles.app}>
      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.logo}>BV</div>
        <div>
          <h1 style={styles.title}>Banasthali Vidyapith</h1>
          <p style={styles.subtitle}>
            Digital Notice Board • Official Announcements
          </p>
        </div>
      </div>

      {/* CATEGORY FILTER */}
      <div style={styles.tabs}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              ...styles.tab,
              background: activeCategory === cat ? "#1976d2" : "#fff",
              color: activeCategory === cat ? "#fff" : "#1976d2"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* HEADING */}
      <h2 style={styles.noticeHeading}>📢 Notices</h2>

      {/* NOTICE CARDS */}
      {filteredNotices.map((notice) => (
        <div
          key={notice.id}
          style={styles.card}
          onClick={() => setSelectedNotice(notice)}
        >
          <div style={styles.cardLeft}></div>

          <div style={styles.cardBody}>
            <div style={styles.cardHeader}>
              <h3 style={styles.noticeTitle}>{notice.title}</h3>
              <span style={styles.time}>{notice.time}</span>
            </div>

            <div style={styles.tags}>
              <span style={styles.tagBlue}>{notice.category}</span>
              {notice.urgent && <span style={styles.tagRed}>Urgent</span>}
            </div>

            <p style={styles.noticeText}>
              {notice.content.length > 120
                ? notice.content.substring(0, 120) + "..."
                : notice.content}
            </p>
          </div>
        </div>
      ))}

      {/* POPUP MODAL */}
      {selectedNotice && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>{selectedNotice.title}</h2>
            <p style={styles.modalText}>{selectedNotice.content}</p>
            <button
              style={styles.closeBtn}
              onClick={() => setSelectedNotice(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  app: {
    fontFamily: "Segoe UI",
    background: "#f2f7ff",
    minHeight: "100vh"
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    padding: 20,
    background: "linear-gradient(90deg,#0d47a1,#1976d2)",
    color: "#fff"
  },
  logo: {
    width: 55,
    height: 55,
    borderRadius: "50%",
    background: "#fff",
    color: "#1976d2",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  title: { margin: 0 },
  subtitle: { margin: 0, opacity: 0.9 },
  tabs: { display: "flex", gap: 10, padding: 20, flexWrap: "wrap" },
  tab: {
    padding: "8px 14px",
    borderRadius: 20,
    border: "1px solid #1976d2",
    cursor: "pointer"
  },
  noticeHeading: { padding: "10px 20px", color: "#0d47a1" },
  card: {
    display: "flex",
    margin: "0 20px 20px",
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 5px 15px rgba(0,0,0,.1)",
    cursor: "pointer"
  },
  cardLeft: { width: 6, background: "#1976d2" },
  cardBody: { padding: 20, flex: 1 },
  cardHeader: { display: "flex", justifyContent: "space-between", gap: 10 },
  noticeTitle: { margin: 0, color: "#0d47a1", fontSize: 16, fontWeight: 600 },
  noticeText: { marginTop: 10, color: "#333", lineHeight: 1.5, fontSize: 14 },
  time: { fontSize: 12, color: "#777" },
  tags: { display: "flex", gap: 8, marginTop: 10 },
  tagBlue: {
    background: "#e3f2fd",
    color: "#1976d2",
    padding: "4px 10px",
    borderRadius: 12,
    fontSize: 12
  },
  tagRed: {
    background: "#ffebee",
    color: "#d32f2f",
    padding: "4px 10px",
    borderRadius: 12,
    fontSize: 12
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  modal: { background: "#fff", padding: 25, width: "90%", maxWidth: 500, borderRadius: 12 },
  modalTitle: { color: "#0d47a1" },
  modalText: { color: "#333", marginTop: 15 },
  closeBtn: {
    marginTop: 20,
    padding: "10px 16px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer"
  }
};
