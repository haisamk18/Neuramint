const ResultCard = ({ result, telemetry }) => {

  if (!result || !telemetry) return null;

  const probability =
    result.failure_probability * 100;

  const isFailure =
    result.machine_failure_prediction === 1;

  const aiAnalysis =
    result.ai_analysis;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">

      {/* Header */}

      <div className="mb-6">

        <h2 className="text-xl font-bold mb-2">
          AI Industrial Intelligence
        </h2>

        <p className="text-slate-500 text-xs">
          Explainable real-time predictive maintenance analysis
        </p>

      </div>

      {/* Status */}

      <div className="mb-6">

        <p className="text-slate-500 text-xs mb-2">
          System Health
        </p>

        <h3
          className={`text-2xl font-bold ${
            isFailure
              ? "text-red-400"
              : "text-green-400"
          }`}
        >
          {isFailure
            ? "FAILURE RISK"
            : "STABLE"}
        </h3>

      </div>

      {/* Metrics */}

      <div className="grid grid-cols-2 gap-3 mb-6">

        <div className="bg-slate-800 rounded-xl p-4">

          <p className="text-slate-500 text-xs mb-2">
            Failure Probability
          </p>

          <h3 className="text-xl font-bold text-cyan-400">
            {probability.toFixed(1)}%
          </h3>

        </div>

        <div className="bg-slate-800 rounded-xl p-4">

          <p className="text-slate-500 text-xs mb-2">
            Risk Severity
          </p>

          <h3 className="text-xl font-bold text-yellow-400">
            {aiAnalysis.severity}
          </h3>

        </div>

      </div>

      {/* Telemetry */}

      <div className="mb-6">

        <h3 className="text-sm font-semibold mb-3">
          Live Telemetry
        </h3>

        <div className="grid grid-cols-2 gap-3">

          <div className="bg-slate-800 p-3 rounded-xl">
            <p className="text-slate-500 text-xs">
              RPM
            </p>

            <h4 className="text-lg font-bold">
              {telemetry.rotational_speed}
            </h4>
          </div>

          <div className="bg-slate-800 p-3 rounded-xl">
            <p className="text-slate-500 text-xs">
              Torque
            </p>

            <h4 className="text-lg font-bold">
              {telemetry.torque} Nm
            </h4>
          </div>

          <div className="bg-slate-800 p-3 rounded-xl">
            <p className="text-slate-500 text-xs">
              Process Temp
            </p>

            <h4 className="text-lg font-bold">
              {telemetry.process_temperature} K
            </h4>
          </div>

          <div className="bg-slate-800 p-3 rounded-xl">
            <p className="text-slate-500 text-xs">
              Tool Wear
            </p>

            <h4 className="text-lg font-bold">
              {telemetry.tool_wear} min
            </h4>
          </div>

        </div>

      </div>

      {/* AI Reasoning */}

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-4">

        <h3 className="text-sm font-semibold mb-3">
          AI Diagnostic Reasoning
        </h3>

        <div className="space-y-3">

          {aiAnalysis.insights.map(
            (insight, index) => (

              <div
                key={index}
                className="flex items-start gap-3"
              >

                <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2"></div>

                <p className="text-slate-300 text-sm leading-6">
                  {insight}
                </p>

              </div>

            )
          )}

        </div>

      </div>

      {/* Recommendation */}

      <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4">

        <h3 className="text-sm font-semibold mb-2 text-cyan-300">
          Maintenance Recommendation
        </h3>

        <p className="text-slate-300 text-sm leading-6">
          {
            aiAnalysis.maintenance_recommendation
          }
        </p>

      </div>

    </div>
  );
};

export default ResultCard;