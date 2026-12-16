"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Vote,
  BarChart3,
  Blocks,
  Info,
} from "lucide-react";

const menuItems = [
  { title: "Vote", path: "/", icon: Vote },
  { title: "Results", path: "/results", icon: BarChart3 },
  { title: "Blockchain", path: "/blockchain", icon: Blocks },
  { title: "About", path: "/about", icon: Info },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside
      className="
        hidden
        md:flex
        w-64
        h-screen
        sticky
        top-0
        bg-slate-900
        text-white
        flex-col
        shadow-xl
      "
    >
      {/* Logo */}
      <div className="p-8 border-b border-slate-800">
        <h1 className="text-3xl font-bold tracking-tight">
          BlockVote
        </h1>

        <p className="mt-3 text-sm text-slate-400 leading-6">
          Custom Blockchain
          <br />
          Voting System
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-2xl
                transition-all
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }
              `}
            >
              <Icon size={20} />
              <span className="font-medium">
                {item.title}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-slate-800">
        <p className="text-sm text-slate-400">
          Built with
        </p>

        <div className="mt-3 space-y-1 text-xs text-slate-500 leading-5">
          <p>React · TypeScript · Tailwind CSS</p>
          <p>FastAPI · Docker</p>
          <p>Digital Signatures · Blockchain</p>
        </div>
      </div>
    </aside>
  );
};
