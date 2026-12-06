import { useEffect, useState } from "react";

const steps = [
  {
    title: "Learn the fundamentals",
    detail: "Components, props, state, events and forms: thinking in React.",
    done: true,
  },
  {
    title: "Master state and effects",
    detail: "useEffect, custom hooks, useReducer, Context and Redux Toolkit.",
    done: true,
  },
  {
    title: "Build professional apps",
    detail: "React Router data loading, React Query, Styled Components and auth.",
    done: true,
  },
  {
    title: "Go full-stack with Next.js",
    detail: "App Router, Server Components, Server Actions, caching and deployment.",
    done: false,
  },
];

export default function App() {
  return (
    <div>
      <h1 className="page-title">React learning roadmap</h1>
      <Steps />
    </div>
  );
}

function Steps() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const [showDetail, setShowDetail] = useState(false);
  const total = steps.length;

  function handlePrevious() {
    if (step > 1) setStep((s) => s - 1);
    setShowDetail(false);
  }

  function handleNext() {
    if (step < total) setStep((s) => s + 1);
    setShowDetail(false);
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrevious();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const current = steps[step - 1];

  return (
    <div>
      <button className="close" onClick={() => setIsOpen((is) => !is)}>
        &times;
      </button>

      {isOpen && (
        <div className="steps">
          <div className="numbers">
            {steps.map((s, i) => (
              <div
                key={i}
                className={`${step >= i + 1 ? "active" : ""} ${s.done ? "done" : ""}`}
                onClick={() => {
                  setStep(i + 1);
                  setShowDetail(false);
                }}
              >
                {s.done ? "✓" : i + 1}
              </div>
            ))}
          </div>
          <div className="track">
            <i style={{ width: `${((step - 1) / (total - 1)) * 100}%` }} />
          </div>

          <StepMessage step={step} done={current.done}>
            {current.title}
            {showDetail && <p className="detail">{current.detail}</p>}
            <div className="buttons">
              <Button
                bgColor="#e7e7e7"
                textColor="#333"
                onClick={() => setShowDetail((d) => !d)}
              >
                {showDetail ? "Hide details" : "Details"}
              </Button>
            </div>
          </StepMessage>

          <div className="buttons">
            <Button
              bgColor="#087ea4"
              textColor="#fff"
              onClick={handlePrevious}
              disabled={step === 1}
            >
              ← Previous
            </Button>
            <Button
              bgColor="#087ea4"
              textColor="#fff"
              onClick={handleNext}
              disabled={step === total}
            >
              Next →
            </Button>
          </div>
          <p className="hint">Tip: use the ← → keys</p>
        </div>
      )}
    </div>
  );
}

function StepMessage({ step, done, children }) {
  return (
    <div className="message">
      <h3>
        Step {step} {done ? <span className="badge">done</span> : <span className="badge next">next</span>}
      </h3>
      {children}
    </div>
  );
}

function Button({ textColor, bgColor, onClick, children, disabled }) {
  return (
    <button
      style={{ backgroundColor: bgColor, color: textColor }}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
