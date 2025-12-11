import React from "react";

export default function WinnerPage() {
  const w = localStorage.getItem("winner");
  const scores = JSON.parse(localStorage.getItem("scores") || '{"A":0,"B":0}');
  const text = w === "A" ? "Команда A" : w === "B" ? "Команда B" : "Тең";
  return (
    <div style={{ textAlign: "center", marginTop: 80 }}>
      <h1>🎉 Жеңген команда: {text} 🎉</h1>
      <p>
        Упай: {scores.A} : {scores.B}
      </p>
      <button
        onClick={() => {
          localStorage.removeItem("team");
          localStorage.removeItem("name");
          localStorage.removeItem("code");
          window.location.href = "/";
        }}
      >
        Кайра
      </button>
    </div>
  );
}
