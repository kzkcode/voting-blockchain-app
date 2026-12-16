import { NavLink } from "react-router-dom";
import {
  Vote,
  BarChart3,
  Blocks,
  Info,
} from "lucide-react";

const menuItems = [
  {
    title: "Vote",
    path: "/",
    icon: Vote,
  },
  {
    title: "Results",
    path: "/results",
    icon: BarChart3,
  },
  {
    title: "Blockchain",
    path: "/blockchain",
    icon: Blocks,
  },
  {
    title: "About",
    path: "/about",
    icon: Info,
  },
];

export const MobileNavbar = () => {
  return (
    <nav
      className="
        md:hidden
        fixed
        bottom-0
        left-0
        right-0
        z-50
        bg-slate-900
        text-white
        border-t
        border-slate-700
      "
    >
      <div
        className="
          grid
          grid-cols-4
          h-16
        "
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                flex
                flex-col
                items-center
                justify-center
                gap-1
                text-xs

                ${
                  isActive
                    ? "text-blue-400"
                    : "text-slate-400"
                }
                `
              }
            >
              <Icon size={20} />

              <span>
                {item.title}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};