import { useNavigate } from "react-router";
import { Bell, Flame, Target, ChevronRight, Play, Star, Clock, Zap } from "lucide-react";

const avatarUrl = "https://images.unsplash.com/photo-1758270705555-015de348a48a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFzaWFuJTIwd29tYW4lMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc2NzU4MzM4fDA&ixlib=rb-4.1.0&q=80&w=1080";
const lessonImg = "https://images.unsplash.com/photo-1663162550928-2c2389cdb27d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdsaXNoJTIwc3BlYWtpbmclMjBwcmFjdGljZSUyMGNvbnZlcnNhdGlvbnxlbnwxfHx8fDE3NzY4NDEzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080";

const quickTopics = [
  { id: "1", emoji: "☕", label: "点咖啡" },
  { id: "2", emoji: "✈️", label: "机场对话" },
  { id: "3", emoji: "💼", label: "商务会议" },
  { id: "4", emoji: "🏥", label: "看医生" },
  { id: "5", emoji: "🛍️", label: "购物" },
];

const recentLessons = [
  { id: "6", title: "Job Interview", subtitle: "商务英语", level: "中级", time: "8 min", stars: 4, color: "#7C3AED" },
  { id: "7", title: "At the Restaurant", subtitle: "日常对话", level: "初级", time: "5 min", stars: 5, color: "#EC4899" },
  { id: "8", title: "Giving Directions", subtitle: "出行英语", level: "初级", time: "6 min", stars: 3, color: "#F59E0B" },
];

const streakDays = [
  { day: "一", done: true },
  { day: "二", done: true },
  { day: "三", done: true },
  { day: "四", done: true },
  { day: "五", done: true },
  { day: "六", done: true },
  { day: "日", done: false },
];

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="pb-24 bg-[#F5F4FF]">
      {/* Header */}
      <div
        className="px-5 pt-10 pb-6"
        style={{ background: "linear-gradient(160deg, #7C3AED 0%, #9D4EDD 50%, #C084FC 100%)" }}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white/60 shadow-md">
              <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-white/75 text-xs">早上好 👋</p>
              <p className="text-white font-semibold text-sm">李晓雨</p>
            </div>
          </div>
          <button className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm relative">
            <Bell size={18} color="white" />
            <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full border border-purple-600" />
          </button>
        </div>

        {/* Streak Banner */}
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-orange-400/90 rounded-xl flex items-center justify-center">
              <Flame size={20} color="white" />
            </div>
            <div>
              <p className="text-white font-bold text-lg leading-none">6天</p>
              <p className="text-white/70 text-xs">连续练习</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {streakDays.map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{
                    background: d.done ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.2)",
                  }}
                >
                  {d.done ? (
                    <Flame size={12} color="#F97316" />
                  ) : (
                    <div className="w-2 h-2 bg-white/30 rounded-full" />
                  )}
                </div>
                <span className="text-[9px] text-white/60">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5">
        {/* Daily Goal */}
        <div className="bg-white rounded-2xl p-4 mt-[-12px] shadow-sm mb-4">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <Target size={16} color="#7C3AED" />
              <span className="text-sm font-semibold text-gray-800">今日目标</span>
            </div>
            <span className="text-sm font-bold text-purple-600">3 / 5 课</span>
          </div>
          <div className="w-full h-2.5 bg-purple-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: "60%",
                background: "linear-gradient(90deg, #7C3AED, #EC4899)",
              }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-gray-400">已完成 3 个课程</span>
            <span className="text-xs text-purple-500 font-medium">还差 2 个 🎯</span>
          </div>
        </div>

        {/* Featured Lesson */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-800">今日精选</h2>
            <button className="flex items-center gap-0.5 text-purple-500 text-sm">
              更多 <ChevronRight size={14} />
            </button>
          </div>
          <div
            className="relative rounded-2xl overflow-hidden h-44 cursor-pointer active:scale-[0.98] transition-transform"
            onClick={() => navigate("/speaking/featured")}
          >
            <img src={lessonImg} alt="lesson" className="absolute inset-0 w-full h-full object-cover" />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(20,0,50,0.85) 0%, rgba(20,0,50,0.2) 60%, transparent 100%)" }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="bg-purple-500/80 text-white text-[10px] px-2 py-0.5 rounded-full backdrop-blur-sm">⭐ 精选</span>
                <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded-full backdrop-blur-sm">中级</span>
              </div>
              <h3 className="text-white">Making Small Talk</h3>
              <div className="flex items-center justify-between mt-1.5">
                <div className="flex items-center gap-3">
                  <span className="text-white/70 text-xs flex items-center gap-1">
                    <Clock size={11} /> 10 分钟
                  </span>
                  <span className="text-white/70 text-xs flex items-center gap-1">
                    <Zap size={11} /> 日常对话
                  </span>
                </div>
                <button
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md active:scale-95 transition-transform"
                  onClick={(e) => { e.stopPropagation(); navigate("/speaking/featured"); }}
                >
                  <Play size={16} fill="#7C3AED" color="#7C3AED" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Practice */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-800">快速练习</h2>
            <button
              className="flex items-center gap-0.5 text-purple-500 text-sm"
              onClick={() => navigate("/practice")}
            >
              全部 <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1" style={{ scrollbarWidth: "none" }}>
            {quickTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => navigate(`/speaking/${topic.id}`)}
                className="flex-shrink-0 flex flex-col items-center gap-1.5 bg-white rounded-2xl px-3 py-3 shadow-sm active:scale-95 transition-transform"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: "linear-gradient(135deg, #EDE9FE, #DDD6FE)" }}
                >
                  {topic.emoji}
                </div>
                <span className="text-[11px] text-gray-600 whitespace-nowrap">{topic.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Continue Learning */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-800">继续学习</h2>
          </div>
          <div className="flex flex-col gap-2.5">
            {recentLessons.map((lesson) => (
              <button
                key={lesson.id}
                onClick={() => navigate(`/speaking/${lesson.id}`)}
                className="bg-white rounded-2xl p-3.5 flex items-center gap-3 shadow-sm active:scale-[0.98] transition-transform text-left"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-xl"
                  style={{ background: `${lesson.color}18` }}
                >
                  {lesson.id === "6" ? "💼" : lesson.id === "7" ? "🍽️" : "🗺️"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{lesson.title}</p>
                  <p className="text-xs text-gray-400">{lesson.subtitle} · {lesson.level}</p>
                  <div className="flex items-center gap-0.5 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={10}
                        fill={i < lesson.stars ? "#F59E0B" : "none"}
                        color={i < lesson.stars ? "#F59E0B" : "#D1D5DB"}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-xs text-gray-400 flex items-center gap-0.5">
                    <Clock size={10} /> {lesson.time}
                  </span>
                  <div className="w-7 h-7 bg-purple-50 rounded-full flex items-center justify-center">
                    <Play size={12} fill="#7C3AED" color="#7C3AED" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
