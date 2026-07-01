import { NavLink } from "react-router-dom";

const menuItems = [
  {
    title: "Vote",
    path: "/",
    icon: "🗳️",
  },
  {
    title: "Results",
    path: "/results",
    icon: "📊",
  },
  {
    title: "Blockchain",
    path: "/blockchain",
    icon: "⛓️",
  },
  {
    title: "About",
    path: "/about",
    icon: "ℹ️",
  },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col shadow-xl">
      {/* Logo */}
      <div className="p-8 border-b border-slate-800">
        <h1 className="text-2xl font-bold">
          BlockVote
        </h1>

        <p className="text-sm text-slate-400 mt-2">
          Blockchain Voting Platform
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `
              flex items-center gap-3
              px-4 py-3
              rounded-xl
              transition-all

              ${
                isActive
                  ? "bg-blue-600 shadow-lg"
                  : "hover:bg-slate-800"
              }
              `
            }
          >
            <span className="text-xl">
              {item.icon}
            </span>

            <span className="font-medium">
              {item.title}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-slate-800">
        <div className="text-sm text-slate-400">
          Full Stack Project
        </div>

        <div className="mt-2 text-xs text-slate-500">
          React + FastAPI + Blockchain
        </div>
      </div>
    </aside>
  );
};