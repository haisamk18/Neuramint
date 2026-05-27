import Sidebar from "./Sidebar";

const Dashboard = ({
  children,
  activePage,
  setActivePage,
}) => {

  return (
    <div className="min-h-screen bg-[#020617] text-white flex">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="ml-[260px] flex-1 p-6">

        {/* Header */}

        <div className="mb-6 flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold tracking-wide">
              AI Industrial Intelligence Dashboard
            </h1>

            <p className="text-slate-500 text-sm mt-2">
              Real-time predictive maintenance and anomaly analysis engine
            </p>

          </div>

          <button
            className="
              px-5
              py-3
              rounded-2xl
              text-sm
              font-semibold
              bg-gradient-to-br
              from-cyan-400
              to-cyan-600
              text-slate-950
              shadow-lg
              shadow-cyan-500/30
              hover:scale-105
              transition-all
              duration-300
            "
          >
            AI System Active
          </button>

        </div>

        {children}

      </div>

    </div>
  );
};

export default Dashboard;