import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Menu, X, LogIn, LogOut } from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../contexts/AuthContext";
import OnboardingTour from "../OnboardingTour";

const navigation = [
  { name: "Dashboard", href: "/" },
  { name: "IGCSE History", href: "/igcse" },
  { name: "CIE History Guide", href: "/cie" },
  { name: "Unit 1: Depth Study", href: "/paper1" },
  { name: "Unit 2: Breadth Study", href: "/paper2" },
  { name: "Unit 3: Thematic Study", href: "/paper3" },
  { name: "Unit 4: International Study", href: "/paper4" },
  { name: "Promo Video", href: "/promo" },
  { name: "Coursework", href: "/coursework" },
  { name: "Vocab & Flashcards", href: "/vocab" },
  { name: "Teaching Slides", href: "/slides" },
  { name: "Study Tools", href: "/tools" },
  { name: "Past Paper Quest", href: "/journey" },
  { name: "Resources Hub", href: "/resources" },
  { name: "Agent Studio", href: "/studio" },
];

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, userData, signInWithGoogle, logout } = useAuth();

  return (
    <div className="h-screen w-full bg-[#FDFCFB] text-[#1A1A1A] flex flex-col font-serif overflow-hidden">
      {/* Top Navigation Bar */}
      <nav className="h-16 border-b-4 border-edexcel-dark flex items-center justify-between px-4 md:px-6 lg:px-10 shrink-0 bg-edexcel text-white relative z-20 w-full">
        <div className="text-xl sm:text-2xl font-black tracking-tighter uppercase italic flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            type="button"
            className="lg:hidden text-white hover:text-white/80 transition-colors"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? (
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            ) : (
              <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
            )}
          </button>
          <span>Pearson <span className="font-sans font-light hidden sm:inline">Edexcel</span><span className="font-sans font-light sm:hidden">Ed.</span> History</span>
        </div>

        <div className="hidden lg:flex flex-1 overflow-x-auto whitespace-nowrap mx-8 space-x-6 font-sans text-[10px] font-bold uppercase tracking-widest text-white no-scrollbar items-center">
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "hover:opacity-80 transition-opacity shrink-0 py-2",
                  isActive && "border-b-2 border-white",
                )
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:block font-sans text-[9px] uppercase font-bold tracking-widest text-white/90">
            {user
              ? `Logged in as: ${user.displayName || user.email}`
              : "Advanced Level / 9HI0"}
          </div>
          {userData?.role === "teacher" && (
            <NavLink
              to="/teacher"
              className="hidden sm:flex font-sans text-[9px] uppercase tracking-widest font-bold text-white hover:underline"
            >
              Teacher Panel
            </NavLink>
          )}
          {user ? (
            <button
              onClick={logout}
              className="px-3 py-1.5 border border-white font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-edexcel transition-colors flex items-center gap-2"
            >
              <LogOut className="w-3 h-3" /> Logout
            </button>
          ) : (
            <button
              onClick={signInWithGoogle}
              className="px-3 py-1.5 border border-white font-sans text-[10px] font-bold uppercase tracking-widest bg-white text-edexcel hover:bg-edexcel-light hover:text-edexcel-dark transition-colors flex items-center gap-2"
            >
              <LogIn className="w-3 h-3" /> Login
            </button>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden lg:flex-row flex-col relative w-full">
        {/* Mobile Nav overlay */}
        {sidebarOpen && (
          <div className="absolute inset-0 z-10 bg-[#FDFCFB] border-b border-[#1A1A1A] flex flex-col p-10 font-sans text-xs font-bold uppercase tracking-widest lg:hidden">
            {navigation.map((item, idx) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "block py-4 border-b border-[#1A1A1A] hover:text-[#C44D32] transition-all",
                    isActive && "text-[#C44D32]",
                  )
                }
                onClick={() => setSidebarOpen(false)}
              >
                <span className="mr-4 text-gray-400">
                  {(idx + 1).toString().padStart(2, "0")}
                </span>
                {item.name}
              </NavLink>
            ))}
          </div>
        )}

        <div className="flex-1 overflow-auto bg-[#FDFCFB]">
          <Outlet />
        </div>
      </main>

      {/* Footer Bar */}
      <footer className="h-12 border-t border-edexcel-dark flex items-center justify-between px-4 md:px-6 lg:px-10 bg-edexcel text-white shrink-0 w-full">
        <div className="font-sans text-[9px] uppercase tracking-widest hidden sm:block text-white/80">
          © 2024 Pearson Edexcel Digital Platform / Beta 0.4.1
        </div>
        <div className="font-sans text-[9px] uppercase tracking-widest text-white/80 shrink-0">
          Active Students: 1,402 — Source Count: 8,920
        </div>
      </footer>
      <OnboardingTour />
    </div>
  );
}
