import {
    LayoutDashboard,
    BrainCircuit,
    Activity,
    ShieldAlert,
  } from "lucide-react";
  
  const menuItems = [
    {
      title: "AI Overview",
      key: "overview",
      icon: <LayoutDashboard size={18} />,
    },
    {
      title: "Telemetry",
      key: "telemetry",
      icon: <Activity size={18} />,
    },
    {
      title: "AI Diagnostics",
      key: "diagnostics",
      icon: <BrainCircuit size={18} />,
    },
    {
      title: "Risk Analysis",
      key: "risk",
      icon: <ShieldAlert size={18} />,
    },
  ];
  
  const Sidebar = ({ activePage, setActivePage }) => {
    return (
      <div className="h-screen w-[260px] bg-slate-950 border-r border-slate-800 fixed left-0 top-0 p-6 flex flex-col">
  
        {/* Logo */}
  
        <div className="mb-10">
  
          <h1 className="text-2xl font-bold text-white tracking-wide">
            NeuroMaint AI
          </h1>
  
          <p className="text-slate-500 text-sm mt-2 leading-6">
            Intelligent Industrial Monitoring System
          </p>
  
        </div>
  
        {/* Menu */}
  
        <div className="space-y-3 flex-1">
  
          {menuItems.map((item, index) => (
  
            <button
              key={index}
  
              onClick={() =>
                setActivePage(item.key)
              }
  
              className={`
                w-full
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-xl
                text-sm
                transition-all
                duration-300
                border
  
                ${
                  activePage === item.key
                    ? "bg-cyan-500/15 border-cyan-500/30 text-cyan-300 shadow-lg shadow-cyan-500/10"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800"
                }
              `}
            >
              {item.icon}
  
              <span>{item.title}</span>
  
            </button>
  
          ))}
  
        </div>
  
        {/* Status */}
  
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
  
          <p className="text-slate-500 text-xs mb-2">
            AI Engine Status
          </p>
  
          <div className="flex items-center gap-2">
  
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
  
            <p className="text-sm text-green-400 font-medium">
              ACTIVE
            </p>
  
          </div>
  
        </div>
  
      </div>
    );
  };
  
  export default Sidebar;