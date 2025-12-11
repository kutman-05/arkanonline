import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

let socket;

export default function GamePage() {
  const navigate = useNavigate();
  const [state, setState] = useState({
    teamsCount: { A: 0, B: 0 },
    scores: { A: 0, B: 0 },
    ropePos: 0,
    running: false,
    timerSec: 0,
    question: null,
  });
  const [answer, setAnswer] = useState("");
  const [joined, setJoined] = useState(false);
  const [me, setMe] = useState({ team: null, name: null });

  useEffect(() => {
    socket = io("http://localhost:3001");
    socket.on("state", (s) => {
      setState((prev) => ({
        ...prev,
        teamsCount: s.teamsCount,
        scores: s.scores,
        ropePos: s.ropePos,
        running: s.running,
        timerSec: s.timerSec,
        question: s.question,
      }));
    });
    socket.on("join_ok", ({ team }) => {
      setJoined(true);
      setMe((prev) => ({ ...prev, team }));
    });
    socket.on("join_failed", ({ reason }) => alert("Join failed: " + reason));
    socket.on("welcome", (d) => console.log("welcome", d));
    socket.on("correct", (d) => {
      // update handled via state broadcast
    });
    socket.on("finished", (d) => {
      localStorage.setItem("winner", d.winner);
      localStorage.setItem("scores", JSON.stringify(d.scores));
      navigate("/winner");
    });
    socket.on("join_ok", () => setJoined(true));
    // Rejoin if we have localStorage code
    const code = localStorage.getItem("code");
    const name = localStorage.getItem("name");
    if (code) {
      socket.emit("join", { name, code });
    } else {
      // go back to join
      navigate("/");
    }

    return () => socket.disconnect();
  }, [navigate]);

  const submitAnswer = () => {
    socket.emit("answer", { answer });
    setAnswer("");
  };

  const startGame = () => {
    const minutes = prompt("Оюн канча мүнөт (1-30):", "5");
    socket.emit("start", { minutes: Number(minutes) });
  };

  const q = me.team === "A" ? state.question?.A : state.question?.B;

  return (
    <div className="game-wrap">
      <div className="score-pane">
        <div className="team-card">
          <h3>Команда A</h3>
          <div>Адамдар: {state.teamsCount?.A || 0}</div>
          <div>Упай: {state.scores?.A || 0}</div>
        </div>
        <div className="field-card">
          <div className="timer-row">
            <div>
              Таймер: {Math.floor(state.timerSec / 60)}:
              {String(state.timerSec % 60).padStart(2, "0")}
            </div>
            <div>
              <button className="start-btn" onClick={startGame}>
                Start
              </button>
            </div>
          </div>

          <div className="rope-area">
            <div
              className="rope-track"
              style={{ transform: `translateX(${state.ropePos}px)` }}
            />
            <div className="player-left" />
            <div className="player-right" />
          </div>

          <div className="question-area">
            <div className="question-title">Суроо:</div>
            <div className="question-text">{q || "Күтүлүүдө..."}</div>
            <div style={{ marginTop: 10 }}>
              <input
                className="inp"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
              <button className="green-btn" onClick={submitAnswer}>
                Жооп берүү
              </button>
            </div>
          </div>

          <div className="scores-small">
            A: {state.scores?.A} — B: {state.scores?.B}
          </div>
        </div>
        <div className="team-card">
          <h3>Команда B</h3>
          <div>Адамдар: {state.teamsCount?.B || 0}</div>
          <div>Упай: {state.scores?.B || 0}</div>
        </div>
      </div>
    </div>
  );
}
