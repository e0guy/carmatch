// src/pages/Quiz.jsx
import { useMemo, useState } from "react";
import { QUESTIONS } from "../data/questions";

export default function Quiz({ onBackHome, onFinish }) {
  const total = QUESTIONS.length;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const q = QUESTIONS[index];

  const progressLabel = useMemo(() => `${index + 1}/${total}`, [index, total]);

  function handlePick(value) {
    // monta o objeto final ANTES de mudar state
    const nextAnswers = { ...answers, [q.id]: value };

    // salva no state (pra UI)
    setAnswers(nextAnswers);

    // se é a última pergunta -> FINALIZA
    const isLast = index === total - 1;
    if (isLast) {
      onFinish(nextAnswers);
      return;
    }

    // senão, vai para próxima
    setIndex((i) => i + 1);
  }

  function handleBackOne() {
    if (index === 0) return;
    setIndex((i) => i - 1);
  }

  const selected = answers[q.id];

  return (
    <div style={styles.page}>
      <div style={styles.top}>
        <button style={styles.link} onClick={index === 0 ? onBackHome : handleBackOne}>
          ← {index === 0 ? "Home" : "Voltar"}
        </button>

        <div style={styles.step}>{progressLabel}</div>
      </div>

      <div style={styles.card}>
        <h2 style={styles.title}>{q.titulo}</h2>

        <div style={styles.options}>
          {q.opcoes.map((op) => {
            const active = selected === op.value;
            return (
              <button
                key={op.value}
                onClick={() => handlePick(op.value)}
                style={{
                  ...styles.option,
                  ...(active ? styles.optionActive : null),
                }}
              >
                {op.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: 24,
    fontFamily: "system-ui, Arial",
    background: "#f6f7fb",
    display: "grid",
    placeItems: "center",
  },
  top: {
    width: "100%",
    maxWidth: 860,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  link: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontWeight: 800,
    fontSize: 16,
  },
  step: {
    padding: "8px 12px",
    borderRadius: 999,
    background: "rgba(0,0,0,0.06)",
    fontWeight: 900,
  },
  card: {
    width: "100%",
    maxWidth: 860,
    background: "#fff",
    borderRadius: 18,
    padding: 18,
    border: "1px solid rgba(0,0,0,0.08)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  },
  title: {
    marginTop: 0,
    marginBottom: 16,
    fontSize: 34,
    lineHeight: 1.1,
  },
  options: {
    display: "grid",
    gap: 12,
  },
  option: {
    padding: "18px 16px",
    borderRadius: 16,
    border: "2px solid rgba(0,0,0,0.12)",
    background: "#fff",
    cursor: "pointer",
    textAlign: "left",
    fontWeight: 900,
    fontSize: 18,
  },
  optionActive: {
    border: "2px solid rgba(0,0,0,0.85)",
  },
};