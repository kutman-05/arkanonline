import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import JoinPage from "./pages/JoinPage";
import GamePage from "./pages/GamePage";
import WinnerPage from "./pages/WinnerPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<JoinPage />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/winner" element={<WinnerPage/>} />
      </Routes>
    </BrowserRouter>
  );
}
