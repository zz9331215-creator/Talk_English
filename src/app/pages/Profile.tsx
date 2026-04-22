import { useState } from "react";
import { ChevronRight, Bell, Shield, Globe, HelpCircle, LogOut, Star, Edit3, Volume2, Moon } from "lucide-react";
import { motion } from "motion/react";

const avatarUrl = "https://images.unsplash.com/photo-1758270705555-015de348a48a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFzaWFuJTIwd29tYW4lMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc2NzU4MzM4fDA&ixlib=rb-4.1.0&q=80&w=400";

const stats = [
  { label: "总课时", value: "47" },
  { label: "总时长", value: "12h" },
  { label: "单词量", value: "1.2k" },
  { label: "好友", value: "28" },
];

const settingsGroups = [
  {
    title: "学习设置",
    items: [
      { icon: Target2, label: "每日目标", value: "5 课/天", hasChevron: true },
      { icon: Volume2, label: "发音引擎", value: "标准美音", hasChevron: true },
      { icon: Bell, label: "练习提醒", value: "每天 20:00", hasChevron: true },
    ],
  },
  {
    title: "应用设置",
    items: [
      { icon: Globe, label: "界面语言", value: "简体中文", hasChevron: true },
      { icon: Moon, label: "深色模式", value: null, hasToggle: true },
      { icon: Shield, label: "隐私设置", value: null, hasChevron: true },
    ],
  },
  {
    title: "帮助与支持",
    items: [
      { icon: Star, label: "给我们评分", value: null, hasChevron: true },
      { icon: HelpCircle, label: "帮助中心", value: null, hasChevron: true },
    ],
  },
];

function Target2({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  );
}

export function Profile() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifOn, setNotifOn] = useState(true);

  return (
    <div className="pb-24 bg-[#F5F4FF]">
      {/* Header */}
      <div
        className="px-5 pt-10 pb-8"
        style={{ background: "linear-gradient(160deg, #7C3AED 0%, #9D4EDD 60%, #C084FC 100%)" }}
      >
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-white">个人中心</h1>
          <button className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Edit3 size={16} color="white" />
          </button>
        </div>

        {/* Avatar + Info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden border-3 border-white shadow-lg">
              <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
            </div>
            <div
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center border-2 border-white text-xs font-bold text-white"
              style={{ background: "linear-gradient(135deg, #F59E0B, #EF4444)" }}
            >
              12
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-white">李晓雨</h2>
            <p className="text-white/70 text-sm">@xiaoyuli · 中级学习者</p>
            <div className="flex items-center gap-1.5 mt-2">
              <div
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                style={{ background: "rgba(255,255,255,0.2)" }}
              >
                🏆 1,240 XP
              </div>
              <div
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                style={{ background: "rgba(255,255,255,0.2)" }}
              >
                🔥 6天连续
              </div>
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="mt-4 bg-white/15 backdrop-blur-sm rounded-2xl p-3">
          <div className="flex justify-between mb-1.5">
            <span className="text-white/80 text-xs">Level 12 → Level 13</span>
            <span className="text-white text-xs font-semibold">1240 / 1800 XP</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: "68%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 mt-[-14px]">
        <div className="bg-white rounded-2xl shadow-sm grid grid-cols-4 divide-x divide-gray-100">
          {stats.map((s, i) => (
            <div key={i} className="py-3 flex flex-col items-center">
              <p className="font-bold text-purple-600">{s.value}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="px-5 mt-4 flex flex-col gap-3">
        {settingsGroups.map((group, gi) => (
          <div key={gi} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="px-4 pt-3 pb-2">
              <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">{group.title}</span>
            </div>
            {group.items.map((item, ii) => {
              const isLast = ii === group.items.length - 1;
              const isToggle = (item as any).hasToggle;
              const isNotif = item.label === "练习提醒";
              const toggleVal = item.label === "深色模式" ? darkMode : notifOn;
              const setToggle = item.label === "深色模式" ? setDarkMode : setNotifOn;

              return (
                <button
                  key={ii}
                  className={`w-full flex items-center gap-3 px-4 py-3 active:bg-gray-50 transition-colors ${!isLast ? "border-b border-gray-50" : ""}`}
                  onClick={isToggle ? () => setToggle(!toggleVal) : undefined}
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "linear-gradient(135deg, #EDE9FE, #DDD6FE)" }}
                  >
                    <item.icon size={15} color="#7C3AED" />
                  </div>
                  <span className="flex-1 text-sm text-gray-700 text-left">{item.label}</span>
                  {(item as any).value && (
                    <span className="text-xs text-gray-400">{(item as any).value}</span>
                  )}
                  {isToggle ? (
                    <div
                      className="w-10 h-5.5 rounded-full relative transition-colors"
                      style={{
                        width: 40, height: 22,
                        background: toggleVal
                          ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                          : "#D1D5DB",
                      }}
                    >
                      <motion.div
                        className="absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow"
                        style={{ width: 18, height: 18, top: 2 }}
                        animate={{ left: toggleVal ? 18 : 2 }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    </div>
                  ) : (item as any).hasChevron ? (
                    <ChevronRight size={15} color="#D1D5DB" />
                  ) : null}
                </button>
              );
            })}
          </div>
        ))}

        {/* Logout */}
        <button className="bg-white rounded-2xl shadow-sm w-full flex items-center gap-3 px-4 py-3.5 active:bg-red-50 transition-colors mb-2">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-red-50 shrink-0">
            <LogOut size={15} color="#EF4444" />
          </div>
          <span className="flex-1 text-sm text-red-500 text-left font-medium">退出登录</span>
        </button>

        <p className="text-center text-xs text-gray-300 pb-2">SpeakUp v1.0.0 · 用心学英语 ❤️</p>
      </div>
    </div>
  );
}
