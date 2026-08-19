import {
  ClipboardCheck,
  Users,
  BarChart3,
  LogOut,
} from "lucide-react";

import { supabase } from "../lib/supabase";


function Header({
  activeTab,
  setActiveTab,
}) {

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  const tabs = [
    {
      id: "attendance",
      label: "Daily Attendance",
      icon: ClipboardCheck,
    },
    {
      id: "workers",
      label: "Workers",
      icon: Users,
    },
    {
      id: "summary",
      label: "Monthly Summary",
      icon: BarChart3,
    },
  ];

  return (
    <header className="bg-white border-b border-stone-200">

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="py-4 flex items-center justify-between gap-4">

          <div>
            <h1 className="text-2xl font-bold text-stone-800">
              Attendance Manager
            </h1>

            <p className="text-sm text-stone-500 mt-1">
              Simple daily worker attendance tracking
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 rounded-lg"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>


        <nav className="flex gap-2 overflow-x-auto">

          {tabs.map((tab) => {
            const Icon = tab.icon;

            const isActive =
              activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() =>
                  setActiveTab(tab.id)
                }
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition ${
                  isActive
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-stone-500 hover:text-stone-800"
                }`}
              >
                <Icon size={18} />

                {tab.label}
              </button>
            );
          })}

        </nav>

      </div>
    </header>
  );
}

export default Header;