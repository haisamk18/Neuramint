import { useState } from "react";

const PredictionForm = ({ onPredict }) => {

  const [formData, setFormData] = useState({
    Type: 1,
    air_temperature: 300,
    process_temperature: 310,
    rotational_speed: 1500,
    torque: 40,
    tool_wear: 10,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onPredict(formData);
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-8">

      <div className="mb-8">

        <h2 className="text-3xl font-bold mb-2">
          Industrial Control Panel
        </h2>

        <p className="text-slate-400">
          Configure real-time machine sensor parameters for AI-powered predictive maintenance analysis.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-8"
      >

        {/* Machine Type */}

        <div>

          <label className="block mb-3 text-sm font-semibold text-slate-300">
            Machine Quality Type
          </label>

          <select
            name="Type"
            value={formData.Type}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-600 rounded-xl p-4 text-white"
          >
            <option value={0}>Low Grade Machine (L)</option>
            <option value={1}>Medium Grade Machine (M)</option>
            <option value={2}>High Grade Machine (H)</option>
          </select>

        </div>

        {/* Temperature Section */}

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-slate-300">
                Air Temperature
              </label>

              <span className="text-cyan-400">
                {formData.air_temperature} K
              </span>
            </div>

            <input
              type="range"
              min="250"
              max="400"
              step="1"
              name="air_temperature"
              value={formData.air_temperature}
              onChange={handleChange}
              className="w-full"
            />

          </div>

          <div>

            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-slate-300">
                Process Temperature
              </label>

              <span className="text-cyan-400">
                {formData.process_temperature} K
              </span>
            </div>

            <input
              type="range"
              min="250"
              max="450"
              step="1"
              name="process_temperature"
              value={formData.process_temperature}
              onChange={handleChange}
              className="w-full"
            />

          </div>

        </div>

        {/* Mechanical Section */}

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-slate-300">
                Rotational Speed
              </label>

              <span className="text-cyan-400">
                {formData.rotational_speed} RPM
              </span>
            </div>

            <input
              type="range"
              min="500"
              max="3500"
              step="10"
              name="rotational_speed"
              value={formData.rotational_speed}
              onChange={handleChange}
              className="w-full"
            />

          </div>

          <div>

            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-slate-300">
                Torque
              </label>

              <span className="text-cyan-400">
                {formData.torque} Nm
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="120"
              step="1"
              name="torque"
              value={formData.torque}
              onChange={handleChange}
              className="w-full"
            />

          </div>

        </div>

        {/* Tool Wear */}

        <div>

          <div className="flex justify-between mb-2">

            <label className="text-sm font-semibold text-slate-300">
              Tool Wear Duration
            </label>

            <span className="text-cyan-400">
              {formData.tool_wear} min
            </span>

          </div>

          <input
            type="range"
            min="0"
            max="300"
            step="1"
            name="tool_wear"
            value={formData.tool_wear}
            onChange={handleChange}
            className="w-full"
          />

        </div>

        {/* Submit */}

        <button
          type="submit"
          className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 text-slate-950 font-bold py-4 rounded-xl text-lg shadow-lg"
        >
          Run AI Failure Prediction
        </button>

      </form>

    </div>
  );
};

export default PredictionForm;