import { useState } from "react";
import PredictionForm from "./components/PredictionForm";
import "./index.css";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-icon">❤️</div>
        <h1>Heart Disease <span>Predictor</span></h1>
        <p>ML-powered cardiovascular risk assessment using Random Forest</p>
      </header>
      <main>
        <PredictionForm />
      </main>
      <footer>
        <p>⚠️ For educational purposes only. Not a medical diagnosis tool.</p>
      </footer>
    </div>
  );
}
