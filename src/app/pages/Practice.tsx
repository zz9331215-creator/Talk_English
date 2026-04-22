import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Clock, Users, Star, ChevronRight } from "lucide-react";

const businessImg = "https://images.unsplash.com/photo-1758691736545-5c33b6255dca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzc2Nzc4MTU2fDA&ixlib=rb-4.1.0&q=80&w=400";
const travelImg = "https://images.unsplash.com/photo-1644349664106-6ef94bd358b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhaXJwb3J0JTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3Njg0MTM2M3ww&ixlib=rb-4.1.0&q=80&w=400";
const dailyImg = "https://images.unsplash.com/photo-1764332854941-6d577414c120?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlseSUyMGxpZmUlMjBjb2ZmZWUlMjBtb3JuaW5nfGVufDF8fHx8MTc3Njg0MTM2NHww&ixlib=rb-4.1.0&q=80&w=400";
const socialImg = "https://images.unsplash.com/photo-1763630052152-e787f9d45e54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBmcmllbmRzJTIwcGFydHklMjBmdW58ZW58MXx8fHwxNzc2ODQxMzY4fDA&ixlib=rb-4.1.0&q=80&w=400";

const categories = ["全部", "日常生活", "商务职场", "旅行出行", "社交娱乐", "学术教育"];

const lessons = [
  {
    id: "b1", title: "Job Interview Prep", category: "商务职场", level: "中级", time: "12 min",
    img: businessImg, students: 3200, stars: 4.8, description: "学习面试中的常见问题和专业回答技巧"
  },
  {
    id: "b2", title: "Business Negotiation", category: "商务职场", level: "高级", time: "15 min",
    img: businessImg, students: 1800, stars: 4.7, description: "掌握商务谈判中的关键表达和策略"
  },
  {
    id: "t1", title: "At the Airport", category: "旅行出行", level: "初级", time: "8 min",
    img: travelImg, students: 5400, stars: 4.9, description: "机场值机、安检、登机的英语对话"
  },
  {
    id: "t2", title: "Hotel Check-in", category: "旅行出行", level: "初级", time: "7 min",
    img: travelImg, students: 4100, stars: 4.6, description: "酒店前台办理入住手续的完整对话"
  },
  {
    id: "d1", title: "Ordering Coffee", category: "日常生活", level: "初级", time: "5 min",
    img: dailyImg, students: 7200, stars: 4.9, description: "在咖啡店点单和交流的实用对话"
  },
  {
    id: "d2", title: "Making Small Talk", category: "日常生活", level: "初级", time: "10 min",
    img: dailyImg, students: 6300, stars: 4.8, description: "与陌生人或同事闲聊的话题和技巧"
  },
  {
    id: "s1", title: "Party Conversation", category: "社交娱乐", level: "中级", time: "9 min",
    img: socialImg, students: 2900, stars: 4.5, description: "派对聚会中英语交流的自然表达"
  },
  {
    id: "s2", title: "Movie & TV Chats", category: "社交娱乐", level: "中级", time: "11 min",
    img: socialImg, students: 3500, stars: 4.7, description: "讨论影视作品时的地道英语表达"
  },
];

const levelColors: Record<string, { bg: string; text: string }> = {
  "初级": { bg: "#DCFCE7", text: "#16A34A" },
  "中级": { bg: "#FEF3C7", text: "#D97706" },
  "高级": { bg: "#FEE2E2", text: "#DC2626" },
};

export function Practice() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("全部");
  const [search, setSearch] = useState("");

  const filtered = lessons.filter((l) => {
    const matchCat = activeCategory === "全部" || l.category === activeCategory;
    const matchSearch = l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.description.includes(search) || l.category.includes(search);
    return matchCat && matchSearch;
  });

  return (
    <div className="pb-24 bg-[#F5F4FF]">
      {/* Header */}
      <div style={{ background: "linear-gradient(160deg, #7C3AED 0%, #9D4EDD 60%, #C084FC 100%)" }} className="px-5 pt-10 pb-6">
        <h1 className="text-white mb-1">练习课程</h1>
        <p className="text-white/65 text-sm">选择感兴趣的场景，开始口语练习</p>
        {/* Search */}
        <div className="mt-4 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center gap-2 px-3.5 py-2.5">
          <Search size={16} color="rgba(255,255,255,0.8)" />
          <input
            type="text"
            placeholder="搜索课程..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-white placeholder-white/50 text-sm outline-none"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="px-5 py-3 bg-white shadow-sm">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-sm transition-all active:scale-95"
              style={{
                background: activeCategory === cat ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "#F3F4F6",
                color: activeCategory === cat ? "white" : "#6B7280",
                fontWeight: activeCategory === cat ? 600 : 400,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons */}
      <div className="px-5 pt-4">
        <p className="text-sm text-gray-500 mb-3">共 {filtered.length} 个课程</p>
        <div className="flex flex-col gap-3">
          {filtered.map((lesson) => {
            const lc = levelColors[lesson.level] || levelColors["初级"];
            return (
              <button
                key={lesson.id}
                onClick={() => navigate(`/speaking/${lesson.id}`)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm flex active:scale-[0.98] transition-transform text-left"
              >
                {/* Thumbnail */}
                <div className="w-24 h-28 shrink-0 relative overflow-hidden">
                  <img src={lesson.img} alt={lesson.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to right, transparent 60%, white 100%)" }} />
                </div>
                {/* Content */}
                <div className="flex-1 p-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                        style={{ background: lc.bg, color: lc.text }}
                      >
                        {lesson.level}
                      </span>
                      <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{lesson.category}</span>
                    </div>
                    <h4 className="text-gray-800 text-sm">{lesson.title}</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-2">{lesson.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-gray-400 flex items-center gap-0.5">
                        <Clock size={10} /> {lesson.time}
                      </span>
                      <span className="text-[11px] text-gray-400 flex items-center gap-0.5">
                        <Users size={10} /> {(lesson.students / 1000).toFixed(1)}k
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <Star size={11} fill="#F59E0B" color="#F59E0B" />
                      <span className="text-[11px] text-gray-600 font-medium">{lesson.stars}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center pr-3">
                  <ChevronRight size={16} color="#C4B5FD" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
