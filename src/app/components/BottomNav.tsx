import { useNavigate, useLocation } from "react-router";
import { Home, BookOpen, Mic, BarChart2, User } from "lucide-react";

const navItems = [
  { icon: Home, label: "首页", path: "/" },
  { icon: BookOpen, label: "练习", path: "/practice" },
  { icon: Mic, label: "开口说", path: "/speaking", center: true },
  { icon: BarChart2, label: "进度", path: "/progress" },
  { icon: User, label: "我的", path: "/profile" },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div
      className="shrink-0 bg-white border-t border-gray-100"
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 8px)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
      }}
    >
      <div className="flex items-end justify-around px-2 pt-2 pb-2">
        {navItems.map((item) => {
          const active = isActive(item.path);
          if (item.center) {
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center -mt-6"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95"
                  style={{
                    background: active
                      ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                      : "linear-gradient(135deg, #8B5CF6, #EC4899)",
                    boxShadow: "0 4px 16px rgba(124,58,237,0.45)",
                  }}
                >
                  <item.icon size={22} color="white" />
                </div>
                <span
                  className="text-[10px] mt-1"
                  style={{ color: active ? "#7C3AED" : "#9CA3AF" }}
                >
                  {item.label}
                </span>
              </button>
            );
          }
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-0.5 px-2 py-1 transition-all active:scale-95"
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors"
                style={{ background: active ? "rgba(124,58,237,0.12)" : "transparent" }}
              >
                <item.icon
                  size={20}
                  color={active ? "#7C3AED" : "#9CA3AF"}
                  strokeWidth={active ? 2.5 : 1.8}
                />
              </div>
              <span
                className="text-[10px]"
                style={{ color: active ? "#7C3AED" : "#9CA3AF", fontWeight: active ? 600 : 400 }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
