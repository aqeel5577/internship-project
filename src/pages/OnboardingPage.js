import { useState } from "react";
import { Link } from "react-router-dom";

function OnboardingPage() {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    if (step === 1 && (!form.name || !form.email)) {
      alert("Please fill Name and Email");
      return;
    }

    if (step === 2 && !form.company) {
      alert("Please enter Company Name");
      return;
    }

    setStep(step + 1);
  };

  const previousStep = () => {
    setStep(step - 1);
  };

  return (
    <div className="onboarding">

      <h1>Customer Onboarding Portal</h1>

      <div className="progress">
        Step {step} of 3
      </div>

      {step === 1 && (
        <div className="form-card">
          <h2>Personal Information</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <button onClick={nextStep}>
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="form-card">
          <h2>Company Information</h2>

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
          />

          <button onClick={previousStep}>
            Back
          </button>

          <button onClick={nextStep}>
            Next
          </button>
        </div>
      )}

      {step === 3 && (
  <div className="form-card">
    <h2>🎉 Success</h2>

    <p>
      Welcome <b>{form.name}</b>
    </p>

    <p>Your onboarding is completed successfully.</p>

    <button
      onClick={() => {
        setStep(1);
      }}
    >
      Start Again
    </button>

    <Link to="/dashboard">
      <button
        style={{
          marginTop: "15px",
          marginLeft: "10px",
          background: "#2563eb",
          color: "#fff",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Go to Dashboard
      </button>
    </Link>
  </div>
)}
    </div>
  );
}

export default OnboardingPage;