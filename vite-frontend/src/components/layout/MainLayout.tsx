import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { MobileNavbar } from "./MobileNavbar";

type Props = {
  children: ReactNode;
};

export const MainLayout = ({ children }: Props) => {
  return (
    <div
      className="
        min-h-screen
        bg-slate-100
        flex
      "
    >

      {/* PC Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>


      {/* Mobile Bottom Navigation */}
      <MobileNavbar />


      {/* Main Content */}
      <main
        className="
          flex-1
          p-4
          md:p-8
          pb-24
          md:pb-8
          overflow-y-auto
        "
      >
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

    </div>
  );
};