import { useState } from "react";
import { predictHeartDisease } from "../api/predict";
import ResultCard from "./ResultCard";

const fields = [
  { name: "age", label: "Age", type: "number", min: 1, max: 120, step: 1, hint: "years" },
  { name: "sex", label: "Sex", type: "number", min: 0, max: 1, step: 1, hint: "1=Male, 0=Female" },
  { name: "cp", label: "Chest Pain Type", type: "number", min: 0, max: 3, step: 1, hint: "0=typical angina, 1=atypical, 2=non-anginal, 3=asymptomatic" },
  { name: "trestbps", label: "Resting Blood Pressure", type: "number", min: 80, max: 250, step: 1, hint: "mm Hg" },
  { name: "chol", label: "Cholesterol", type: "number", min: 100, max: 600, step: 1, hint: "mg/dl" },
  { name: "fbs", label: "Fasting Blood Sugar > 120", type: "number", min: 0, max: 1, step: 1, hint: "1=True, 0=False" },
  { name: "restecg", label: "Resting ECG", type: "number", min: 0, max: 2, step: 1, hint: "0=normal, 1=ST-T abnormality, 2=LV hypertrophy" },
  { name: "thalach", label: "Max Heart Rate", type: "number", min: 60, max: 250, step: 1, hint: "bpm" },
  { name: "exang", label: "Exercise Induced Angina", type: "number", min: 0, max: 1, step: 1, hint: "1=Yes, 0=No" },
  { name: "oldpeak", label: "ST Depression", type: "number", min: 0, max: 10, step: 0.1, hint: "induced by exercise vs rest" },
  { name: "slope", label: "Slope of ST Segment", type: "number", min: 0, max: 2, step: 1, hint: "0=upsloping, 1=flat, 2=downsloping" },
  { name: "ca", label: "Major Vessels (Fluoroscopy)", type: "number", min: 0, max: 3, step: 1, hint: "0–3 vessels colored" },
  { name: "thal", label: "Thalassemia", type: "number", min: 0, max: 3, step: 1, hint: "0=normal, 1=fixed defect, 2=reversible defect, 3=unknown" },
];

const defaults = {
  age: 52, sex: 1, cp: 0, trestbps: 125, chol: 212, fbs: 0,
  restecg: 1, thalach: 168, exang: 0, oldpeak: 1.0, slope: 2, ca: 2, thal: 2,
};

export default function PredictionForm() {
  const [form, setForm] = useState(defaults);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, step } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: step === "0.1" ? parseFloat(value) : parseInt(value),
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await predictHeartDisease(form);
      setResult(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(defaults);
    setResult(null);
    setError(null);
  };

  return (
    <div className="card">
      <h2>Patient Data Input</h2>
      <div className="fields-grid">
        {fields.map((f) => (
          <div key={f.name} className="field">
            <label>{f.label}</label>
            <input
              type={f.type}
              name={f.name}
              value={form[f.name]}
              min={f.min}
              max={f.max}
              step={f.step}
              onChange={handleChange}
            />
            <span className="hint">{f.hint}</span>
          </div>
        ))}
      </div>
      <div className="btn-row">
        <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? (
            <><span className="spinner" /> Analyzing...</>
          ) : (
            "🔍 Run Prediction"
          )}
        </button>
        <button className="btn-secondary" onClick={handleReset}>Reset</button>
      </div>
      {error && <div className="error-box">❌ {error}</div>}
      {result && <ResultCard result={result} />}
    </div>
  );
}
