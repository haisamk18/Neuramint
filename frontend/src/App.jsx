import { useEffect, useState } from "react";

import Dashboard from "./components/Dashboard";
import ResultCard from "./components/ResultCard";
import AnalyticsChart from "./components/AnalyticsChart";

import API from "./services/api";

function App() {

  const [telemetry, setTelemetry] = useState(null);

  const [result, setResult] = useState(null);

  const [history, setHistory] = useState([]);

  const [activePage, setActivePage] =
    useState("overview");

  const fetchTelemetry = async () => {

    try {

      const telemetryResponse =
        await API.get("/telemetry");

      const telemetryData =
        telemetryResponse.data;

      setTelemetry(telemetryData);

      const predictionResponse =
        await API.post(
          "/predict",
          telemetryData
        );

      const predictionData =
        predictionResponse.data;

      setResult(predictionData);

      const newPoint = {
        time: new Date().toLocaleTimeString(),

        rpm_scaled:
          telemetryData.rotational_speed / 50,

        torque:
          telemetryData.torque,

        air_temperature:
          telemetryData.air_temperature,

        process_temperature:
          telemetryData.process_temperature,

        failure_probability:
          predictionData.failure_probability * 100,
      };

      setHistory((prev) => {

        const updated = [...prev, newPoint];

        return updated.slice(-25);

      });

    } catch (error) {

      console.error(
        "Live telemetry error:",
        error
      );

    }

  };

  useEffect(() => {

    fetchTelemetry();

    const interval = setInterval(() => {
      fetchTelemetry();
    }, 300);

    return () => clearInterval(interval);

  }, []);

  return (
    <Dashboard
      activePage={activePage}
      setActivePage={setActivePage}
    >

      {/* TOP STATUS */}

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <p className="text-slate-500 text-xs mb-2">
            Telemetry Stream
          </p>

          <h3 className="text-lg font-bold text-green-400">
            ACTIVE
          </h3>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <p className="text-slate-500 text-xs mb-2">
            AI Inference
          </p>

          <h3 className="text-lg font-bold text-cyan-400">
            RUNNING
          </h3>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <p className="text-slate-500 text-xs mb-2">
            Refresh Rate
          </p>

          <h3 className="text-lg font-bold text-yellow-400">
            300ms
          </h3>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <p className="text-slate-500 text-xs mb-2">
            System Stability
          </p>

          <h3 className="text-lg font-bold text-purple-400">
            STABLE
          </h3>
        </div>

      </div>

      {/* PAGE RENDERING */}

      {activePage === "overview" && (

        <div className="grid xl:grid-cols-[420px_1fr] gap-6">

          <ResultCard
            result={result}
            telemetry={telemetry}
          />

          <AnalyticsChart history={history} />

        </div>

      )}

      {activePage === "telemetry" && (

        <AnalyticsChart history={history} />

      )}

      {activePage === "diagnostics" && (

        <ResultCard
          result={result}
          telemetry={telemetry}
        />

      )}

      {activePage === "risk" && (

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

          <h2 className="text-2xl font-bold mb-4">
            AI Risk Analysis Engine
          </h2>

          <p className="text-slate-400 leading-8">
            The AI continuously evaluates thermal,
            rotational, torque, and wear-based
            anomalies to estimate industrial failure
            probabilities and maintenance urgency
            in real time.
          </p>

        </div>

      )}

    </Dashboard>
  );
}

export default App;