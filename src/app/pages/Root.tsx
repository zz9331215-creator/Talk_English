import { Outlet, useLocation } from "react-router";
import { BottomNav } from "../components/BottomNav";

export function Root() {
  const location = useLocation();
  const isSpeakingSession = location.pathname.startsWith("/speaking/") && location.pathname !== "/speaking/";

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-200 via-purple-100 to-indigo-200 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div
        className="relative bg-[#F5F4FF] overflow-hidden shadow-2xl"
        style={{
          width: "min(390px, 100vw)",
          height: "min(844px, 100vh)",
          borderRadius: "min(48px, 6vw)",
          border: "8px solid #1a1a2e",
          boxShadow: "0 40px 80px rgba(100,60,180,0.35), 0 0 0 2px rgba(255,255,255,0.15) inset",
        }}
      >
        {/* Status Bar */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 pt-3 pb-1">
          <span className="text-xs font-semibold text-gray-700">9:41</span>
          <div className="w-24 h-5 bg-[#1a1a2e] rounded-full mx-auto" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }} />
          <div className="flex items-center gap-1">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <rect x="0" y="4" width="3" height="8" rx="1" fill="#1a1a2e"/>
              <rect x="4.5" y="2.5" width="3" height="9.5" rx="1" fill="#1a1a2e"/>
              <rect x="9" y="0.5" width="3" height="11.5" rx="1" fill="#1a1a2e"/>
              <rect x="13.5" y="0" width="2.5" height="12" rx="1" fill="#1a1a2e" opacity="0.3"/>
            </svg>
            <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
              <path d="M7 2.5C9.8 2.5 12.3 3.7 14 5.7L12.6 7C11.3 5.5 9.3 4.5 7 4.5C4.7 4.5 2.7 5.5 1.4 7L0 5.7C1.7 3.7 4.2 2.5 7 2.5Z" fill="#1a1a2e"/>
              <path d="M7 6C8.8 6 10.4 6.8 11.5 8L10.1 9.3C9.4 8.5 8.2 8 7 8C5.8 8 4.6 8.5 3.9 9.3L2.5 8C3.6 6.8 5.2 6 7 6Z" fill="#1a1a2e"/>
              <circle cx="7" cy="11" r="1.5" fill="#1a1a2e"/>
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="22" height="11" rx="3.5" stroke="#1a1a2e" strokeOpacity="0.35"/>
              <rect x="1.5" y="1.5" width="18" height="9" rx="2.5" fill="#1a1a2e"/>
              <path d="M23 4.5V7.5C23.8 7.2 24.5 6.5 24.5 6C24.5 5.5 23.8 4.8 23 4.5Z" fill="#1a1a2e" fillOpacity="0.4"/>
            </svg>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="absolute inset-0 flex flex-col" style={{ paddingTop: "28px" }}>
          <div className="flex-1 overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            <Outlet />
          </div>
          {!isSpeakingSession && <BottomNav />}
        </div>
      </div>
    </div>
  );
}
