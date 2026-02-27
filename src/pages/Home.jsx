// src/pages/Home.jsx

export default function Home({ onStart }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.h1}>CarMatch 🚗</h1>

      <p style={styles.p}>
        Responda algumas perguntas e eu te recomendo
        os carros que mais combinam com você.
      </p>

      <button style={styles.button} onClick={onStart}>
        Começar teste
      </button>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "grid",
    placeContent: "center",
    gap: 16,
    padding: 24,
    fontFamily: "system-ui, Arial",
    textAlign: "center",
  },
  h1: {
    fontSize: 64,
    margin: 0,
    color: "#1f2d3d",
  },
  p: {
    margin: 0,
    fontSize: 18,
    opacity: 0.75,
  },
  button: {
    marginTop: 10,
    padding: "14px 18px",
    borderRadius: 16,
    border: "1px solid rgba(0,0,0,0.12)",
    cursor: "pointer",
    fontSize: 16,
    fontWeight: 700,
    background: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  },
};