import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SmartCutApp } from "./components";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SmartCutApp />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;