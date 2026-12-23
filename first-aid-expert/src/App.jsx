
import React, { useEffect, useState } from "react";
import "./App.css";
import { evaluatePatient } from "./data/expertEngine";

const initialForm = {
  patientName: "",
  age: "",
  condition: "bleeding",
  unconscious: "no",
  abnormalBreathing: "no",
  severeBleeding: "no",
  chestPain: "no",
  strokeSigns: "no",
  severeAllergy: "no",
  notes: ""
};

const conditions = [
  ["bleeding", "Severe bleeding"],
  ["burns", "Burns and scalds"],
  ["choking", "Choking"],
  ["stroke", "Possible stroke"],
  ["heart", "Possible heart attack"],
  ["seizure", "Seizure"],
  ["fracture", "Possible fracture"],
  ["allergy", "Severe allergic reaction"],
  ["fainting", "Fainting"],
  ["poisoning", "Possible poisoning"]
];

function App() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("firstAidHistory")) || [];
    } catch {
      return [];
    }
  });
  const [activeTab, setActiveTab] = useState("assessment");

  useEffect(() => {
    localStorage.setItem("firstAidHistory", JSON.stringify(history));
  }, [history]);

  const updateField = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const analyzePatient = (e) => {
    e.preventDefault();

    const assessment = evaluatePatient(form);

    const newResult = {
      ...assessment,
      id: Date.now(),
      patientName: form.patientName || "Anonymous Patient",
      age: form.age || "Not provided",
      condition: form.condition,
      date: new Date().toLocaleString()
    };

    setResult(newResult);
    setHistory((previous) => [newResult, ...previous].slice(0, 30));
    setActiveTab("result");
  };

  const resetAssessment = () => {
    setForm(initialForm);
    setResult(null);
    setActiveTab("assessment");
  };

  const deleteHistory = (id) => {
    setHistory((previous) => previous.filter((item) => item.id !== id));
  };

  const showHistoryResult = (item) => {
    setResult(item);
    setActiveTab("result");
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✚</div>
          <div>
            <h2>FirstAid<span>AI</span></h2>
            <small>Expert System</small>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <button
          className={activeTab === "assessment" ? "nav active" : "nav"}
          onClick={resetAssessment}
        >
          <span>▦</span> Patient Assessment
        </button>

        <button
          className={activeTab === "result" ? "nav active" : "nav"}
          onClick={() => result && setActiveTab("result")}
        >
          <span>◉</span> Recommendations
        </button>

        <button
          className={activeTab === "history" ? "nav active" : "nav"}
          onClick={() => setActiveTab("history")}
        >
          <span>◷</span> Assessment History
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span>ⓘ</span>
            <strong>Important</strong>
            <p>This system supports first-aid learning. It does not replace professional medical care.</p>
          </div>
          <small>FirstAidAI · Educational Prototype</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / {activeTab}</div>
            <h2>
              {activeTab === "assessment" && "Patient Assessment"}
              {activeTab === "result" && "Expert Recommendations"}
              {activeTab === "history" && "Assessment History"}
            </h2>
          </div>
          <div className="top-right">
            <span className="system-status">
              <i /> Expert Engine Online
            </span>
            <div className="avatar">FA</div>
          </div>
        </header>

        <div className="content">
          {activeTab === "assessment" && (
            <>
              <div className="welcome">
                <div>
                  <span className="eyebrow">FIRST AID DECISION SUPPORT</span>
                  <h1>Assess a patient</h1>
                  <p>
                    Enter the patient's information and symptoms to generate
                    rule-based first-aid guidance.
                  </p>
                </div>
                <div className="welcome-icon">✚</div>
              </div>

              <div className="emergency-banner">
                <span className="emergency-icon">!</span>
                <div>
                  <strong>Is this a life-threatening emergency?</strong>
                  <p>
                    Call your local emergency service immediately.
                    Do not wait for this assessment.
                  </p>
                </div>
              </div>

              <form onSubmit={analyzePatient}>
                <section className="panel">
                  <div className="panel-heading">
                    <div className="section-icon">01</div>
                    <div>
                      <h3>Patient Information</h3>
                      <p>Basic details about the person requiring assistance.</p>
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="field">
                      <label>Patient name</label>
                      <input
                        name="patientName"
                        value={form.patientName}
                        onChange={updateField}
                        placeholder="Enter patient name"
                      />
                    </div>

                    <div className="field">
                      <label>Age (years)</label>
                      <input
                        type="number"
                        name="age"
                        min="0"
                        max="120"
                        value={form.age}
                        onChange={updateField}
                        placeholder="Enter age"
                      />
                    </div>

                    <div className="field full">
                      <label>Emergency / injury type *</label>
                      <select
                        name="condition"
                        value={form.condition}
                        onChange={updateField}
                        required
                      >
                        {conditions.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </section>

                <section className="panel">
                  <div className="panel-heading">
                    <div className="section-icon">02</div>
                    <div>
                      <h3>Critical Symptoms Assessment</h3>
                      <p>
                        Check each warning sign before generating recommendations.
                      </p>
                    </div>
                  </div>

                  <div className="question-grid">
                    {[
                      ["unconscious", "Is the person unconscious or unresponsive?"],
                      ["abnormalBreathing", "Is breathing absent or abnormal?"],
                      ["severeBleeding", "Is there severe or uncontrolled bleeding?"],
                      ["chestPain", "Does the person have new or severe chest pain?"],
                      ["strokeSigns", "Are there possible stroke symptoms (face, arm, speech)?"],
                      ["severeAllergy", "Are there signs of a severe allergic reaction?"]
                    ].map(([name, label]) => (
                      <div className="question" key={name}>
                        <span>{label}</span>
                        <select
                          name={name}
                          value={form[name]}
                          onChange={updateField}
                        >
                          <option value="no">No</option>
                          <option value="yes">Yes</option>
                          <option value="unknown">Not sure</option>
                        </select>
                      </div>
                    ))}
                  </div>

                  <div className="field notes-field">
                    <label>Additional symptoms / observations</label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={updateField}
                      placeholder="Describe other symptoms, injuries, or observations..."
                      rows="4"
                    />
                  </div>
                </section>

                <div className="form-actions">
                  <button type="button" className="btn-secondary" onClick={resetAssessment}>
                    Reset form
                  </button>
                  <button type="submit" className="btn-primary">
                    ✦ Analyze Patient
                  </button>
                </div>
              </form>
            </>
          )}

          {activeTab === "result" && result && (
            <div className="results">
              <div className={`result-header ${result.emergency ? "critical" : ""}`}>
                <div className="result-symbol">
                  {result.emergency ? "!" : "✓"}
                </div>
                <div>
                  <span className="eyebrow">EXPERT SYSTEM ANALYSIS</span>
                  <h1>{result.title}</h1>
                  <p>{result.description}</p>
                </div>
                <span className={`status ${result.emergency ? "danger" : "normal"}`}>
                  {result.emergency ? "EMERGENCY" : "ASSESSMENT"}
                </span>
              </div>

              <div className="patient-summary panel">
                <div>
                  <small>PATIENT</small>
                  <strong>{result.patientName}</strong>
                </div>
                <div>
                  <small>AGE</small>
                  <strong>{result.age}</strong>
                </div>
                <div>
                  <small>ASSESSMENT DATE</small>
                  <strong>{result.date}</strong>
                </div>
              </div>

              {result.alerts && (
                <section className="panel alert-panel">
                  <h3>Detected warning signs</h3>
                  {result.alerts.map((alert) => (
                    <div className="alert-item" key={alert}>
                      <span>!</span> {alert}
                    </div>
                  ))}
                </section>
              )}

              <section className="panel">
                <div className="panel-heading">
                  <div className="section-icon">03</div>
                  <div>
                    <h3>Recommended First Aid Actions</h3>
                    <p>Follow these steps while awaiting appropriate medical care.</p>
                  </div>
                </div>

                <div className="steps">
                  {result.steps.map((step, index) => (
                    <div className="step" key={index}>
                      <span className="step-number">{index + 1}</span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </section>

              {result.warnings?.length > 0 && (
                <section className="panel warning-panel">
                  <h3>Important precautions</h3>
                  {result.warnings.map((warning, index) => (
                    <div className="warning-item" key={index}>
                      <span>⚠</span>
                      <p>{warning}</p>
                    </div>
                  ))}
                </section>
              )}

              <div className="result-actions">
                <button className="btn-secondary" onClick={resetAssessment}>
                  New Assessment
                </button>
                <button
                  className="btn-primary"
                  onClick={() => window.print()}
                >
                  ↓ Print Report
                </button>
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Previous Assessments</h3>
                  <p>Review the locally saved assessment results.</p>
                </div>
                <span className="history-count">{history.length} Records</span>
              </div>

              {history.length === 0 ? (
                <div className="empty-state">
                  <div>◷</div>
                  <h3>No assessments yet</h3>
                  <p>Patient assessments will appear here.</p>
                  <button className="btn-primary" onClick={resetAssessment}>
                    Start Assessment
                  </button>
                </div>
              ) : (
                <div className="history-list">
                  {history.map((item) => (
                    <div className="history-row" key={item.id}>
                      <div className="history-icon">{item.emergency ? "!" : "✓"}</div>
                      <div className="history-info">
                        <strong>{item.patientName}</strong>
                        <small>{item.title} · {item.date}</small>
                      </div>
                      <span className={item.emergency ? "history-danger" : "history-normal"}>
                        {item.emergency ? "Emergency" : "Standard"}
                      </span>
                      <button
                        className="view-btn"
                        onClick={() => showHistoryResult(item)}
                      >
                        View
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => deleteHistory(item.id)}
                        aria-label="Delete assessment"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          <footer>
            <p>
              FirstAidAI · Educational prototype · Not a substitute for
              professional medical advice or emergency services.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
