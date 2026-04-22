import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { Flame, Trophy, Target, Clock, TrendingUp, Award } from "lucide-react";
import { motion } from "motion/react";

const weekData = [
  { day: "周一", minutes: 15, lessons: 2 },
  { day: "周二", minutes: 28, lessons: 4 },
  { day: "周三", minutes: 12, lessons: 2 },
  { day: "周四", minutes: 35, lessons: 5 },
  { day: "周五", minutes: 22, lessons: 3 },
  { day: "周六", minutes: 40, lessons: 6 },
  { day: "周日", minutes: 8, lessons: 1 },
];

const totalMinutes = weekData.reduce((s, d) => s + d.minutes, 0);
const totalLessons = weekData.reduce((s, d) => s + d.lessons, 0);

const calendarData = Array.from({ length: 35 }).map((_, i) => ({
  day: i + 1,
  active: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27].includes(i + 1),
  today: i + 1 === 27,
}));

const badges = [
  { id: 1, icon: "🔥", title: "连续7天", desc: "坚持练习一周", earned: true, color: "#FEF3C7" },
  { id: 2, icon: "🎯", title: "完美发音", desc: "获得满分评价", earned: true, color: "#DCFCE7" },
  { id: 3, icon: "⚡", title: "速成达人", desc: "单日完成5课", earned: true, color: "#EDE9FE" },
  { id: 4, icon: "🌟", title: "30天挑战", desc: "坚持练习一个月", earned: false, color: "#F3F4F6" },
  { id: 5, icon: "🏆", title: "百课达人", desc: "完成100个课程", earned: false, color: "#F3F4F6" },
  { id: 6, icon: "🎪", title: "社交达人", desc: "完成所有社交课", earned: false, color: "#F3F4F6" },
];

export function Progress() {
  return (
    <div className="pb-24 bg-[#F5F4FF]">
      {/* Header */}
      <div
        className="px-5 pt-10 pb-6"
        style={{ background: "linear-gradient(160deg, #7C3AED 0%, #9D4EDD 60%, #C084FC 100%)" }}
      >
        <h1 className="text-white mb-1">学习进度</h1>
        <p className="text-white/65 text-sm">坚持每天练习，进步看得见</p>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { icon: Flame, value: "6", label: "连续天数", color: "#FCD34D" },
            { icon: Clock, value: `${totalMinutes}m`, label: "本周时长", color: "#86EFAC" },
            { icon: Target, value: `${totalLessons}`, label: "本周课程", color: "#93C5FD" },
          ].map((stat, i) => (
            <div key={i} className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 text-center">
              <stat.icon size={18} color={stat.color} className="mx-auto mb-1" />
              <p className="text-white font-bold text-lg leading-none">{stat.value}</p>
              <p className="text-white/65 text-[11px] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 pt-4 flex flex-col gap-4">
        {/* Weekly Chart */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800 text-sm">本周练习（分钟）</h3>
            <div className="flex items-center gap-1 text-green-600">
              <TrendingUp size={13} />
              <span className="text-xs font-medium">+23%</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={weekData} barSize={28} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="barGradientActive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
                <linearGradient id="barGradientNormal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C4B5FD" />
                  <stop offset="100%" stopColor="#DDD6FE" />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#D1D5DB" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", fontSize: 12 }}
                formatter={(val) => [`${val} 分钟`, "练习时长"]}
              />
              <Bar dataKey="minutes" radius={[6, 6, 0, 0]}>
                {weekData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.day === "周六" ? "url(#barGradientActive)" : "url(#barGradientNormal)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Level Progress */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
              >
                <Trophy size={18} color="white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">中级学习者</p>
                <p className="text-xs text-gray-400">Level 12</p>
              </div>
            </div>
            <span className="text-sm font-bold text-purple-600">1,240 XP</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2.5 bg-purple-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)" }}
                initial={{ width: 0 }}
                animate={{ width: "68%" }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
            <span className="text-xs text-gray-400 shrink-0">1800 XP</span>
          </div>
          <p className="text-xs text-gray-400 mt-1.5">距下一等级还需 560 XP</p>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-800 text-sm">2026年4月</h3>
            <span className="text-xs text-purple-600 font-medium">24天活跃</span>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["日", "一", "二", "三", "四", "五", "六"].map((d) => (
              <div key={d} className="text-center text-[10px] text-gray-400 py-0.5">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {calendarData.map((d) => (
              <div
                key={d.day}
                className="aspect-square rounded-lg flex items-center justify-center text-[11px]"
                style={{
                  background: d.today
                    ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                    : d.active
                      ? "#EDE9FE"
                      : "transparent",
                  color: d.today ? "white" : d.active ? "#7C3AED" : "#9CA3AF",
                  fontWeight: d.today || d.active ? 600 : 400,
                }}
              >
                {d.day}
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-2">
          <div className="flex items-center gap-2 mb-3">
            <Award size={16} color="#7C3AED" />
            <h3 className="text-gray-800 text-sm">成就徽章</h3>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className="rounded-xl p-3 text-center flex flex-col items-center gap-1"
                style={{
                  background: badge.color,
                  opacity: badge.earned ? 1 : 0.5,
                }}
              >
                <span className="text-2xl">{badge.icon}</span>
                <p className="text-[11px] font-semibold text-gray-700 leading-tight">{badge.title}</p>
                <p className="text-[10px] text-gray-400 leading-tight">{badge.desc}</p>
                {!badge.earned && (
                  <span className="text-[9px] bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded-full">未解锁</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}