import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

let socket;
export default function JoinPage() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [codes, setCodes] = useState({ A: "TEAM-A-111", B: "TEAM-B-222" });
  const [counts, setCounts] = useState({ A: 0, B: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    socket = io("http://localhost:3001");
    socket.on("welcome", (d) => {
      if (d?.codes) setCodes(d.codes);
    });
    socket.on("state", (s) => {
      if (s?.teamsCount) setCounts(s.teamsCount);
    });
    socket.on("join_ok", () => {
      localStorage.setItem(
        "name",
        name || "P" + Math.floor(Math.random() * 1000)
      );
      // store code as team code for reconnect -> store actual code string
      localStorage.setItem("code", code);
      navigate("/game");
    });
    socket.on("join_failed", ({ reason }) => alert("Join failed: " + reason));
    return () => socket.disconnect();
  }, [navigate, name]);

  const doJoin = () => {
    if (!code) {
      alert("Команда кодун киргиз");
      return;
    }
    socket.emit("join", { name, code });
  };

  return (
    <div className="join-wrap">
      <div className="card join-card">
        <h2>Аркан тартыш — Класстагы оюн</h2>
        <p>Команда тандаңыз жана команданын кодун жазыңыз.</p>

        <input
          className="inp"
          placeholder="Атыңыз"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <div style={{ flex: 1 }}>
            <button className="team-btn" onClick={() => setCode(codes.A)}>
              Команда A
            </button>
          </div>
          <div style={{ flex: 1 }}>
            <button className="team-btn red" onClick={() => setCode(codes.B)}>
              Команда B
            </button>
          </div>
        </div>

        <input
          className="inp"
          placeholder={`Код (мисалы ${codes.A})`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{ marginTop: 10 }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 8,
          }}
        >
          <div>
            Команда A: <strong>{counts.A}</strong>
          </div>
          <div>
            Команда B: <strong>{counts.B}</strong>
          </div>
        </div>

        <button
          className="start-btn"
          onClick={doJoin}
          style={{ marginTop: 12 }}
        >
          Кирүү
        </button>
        <small style={{ display: "block", marginTop: 8, color: "#666" }}>
          Эскертүү: бир командага максимум {20} адам.
        </small>
      </div>
    </div>
  );
}
