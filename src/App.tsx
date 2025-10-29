import { useState } from "react";
import { stringCalculator } from "./stringCalculator";

const App = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");

  const allowedRegex = /^[0-9,\n]*$/;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;

    if (!allowedRegex.test(value)) {
      setError("Only numbers and commas are allowed.");
      return;
    }

    setError("");
    setInput(value);
  };

  const handleCalculate = () => {
    try {
      const value = stringCalculator(input);
      setResult(value);
      setError("");
    } catch (err: any) {
      setError(err.message);
      setResult(null);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >

      <div
        style={{
          width: "600px",
          height: "400px",
          borderRadius: "10px",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1594352161389-11756265d1b5?q=80&w=2574&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >

        <div
          style={{
            backgroundColor: "rgba(255,255,255,0.75)",
            padding: "20px",
            borderRadius: "8px",
            width: "80%",
          }}
        >
          <h2 style={{ marginTop: 0 }}>String Calculator</h2>

          <label htmlFor="numbers-input" style={{ fontWeight: "bold" }}>
            Enter numbers (comma separated)
          </label>

          <textarea
            id="numbers-input"
            placeholder="Example: 1,2,3"
            value={input}
            onChange={handleChange}
            style={{
              width: "96%",
              height: "100px",        
              marginTop: "8px",
              marginBottom: "12px",
              padding: "8px",
              borderRadius: "5px",
              resize: "none",       
            }}
          />

          <button
            onClick={handleCalculate}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#008cba",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Calculate
          </button>

          {result !== null && (
            <p style={{ color: "green", marginTop: "10px" }} role="status">
              ✅ Result: {result}
            </p>
          )}

          {error && (
            <p style={{ color: "red", marginTop: "10px" }} role="alert">
              ❗ {error}
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default App;
