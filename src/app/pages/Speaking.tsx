import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Mic, MicOff, RotateCcw, ChevronRight, Volume2, CheckCircle, XCircle, Lightbulb } from "lucide-react";

const lessonData: Record<string, { title: string; category: string; prompt: string; tips: string[] }> = {
  featured: {
    title: "Making Small Talk",
    category: "日常对话",
    prompt: "Hi! Nice weather we're having today, isn't it? I heard it might rain this weekend though. Do you have any plans?",
    tips: ["注意上升语调表达疑问", "保持自然的语速", "Try connecting sounds naturally"],
  },
  "1": {
    title: "Ordering Coffee",
    category: "日常生活",
    prompt: "Hi, I'd like to order a large latte with oat milk, please. Oh, and can I get an extra shot of espresso? What's your most popular pastry today?",
    tips: ["清晰发音 'latte' 和 'espresso'", "使用 'I'd like' 比 'I want' 更礼貌", "注意尾音不要省略"],
  },
  "2": {
    title: "At the Airport",
    category: "旅行出行",
    prompt: "Excuse me, I'm looking for the check-in counter for Flight BA219 to London. I also need to declare some items at customs. Could you point me in the right direction?",
    tips: ["练习数字和字母组合发音", "'Excuse me' 要礼貌而自信", "飞行代码要清晰"],
  },
  "3": {
    title: "Business Meeting",
    category: "商务职场",
    prompt: "Good morning, everyone. Thank you for joining today's meeting. I'd like to walk you through our Q3 results and discuss our strategy for the upcoming quarter.",
    tips: ["保持正式语气", "清晰发音专业词汇", "语速适中，展现自信"],
  },
  b1: {
    title: "Job Interview",
    category: "商务职场",
    prompt: "I'm really excited about this opportunity at your company. In my previous role, I led a team of 8 engineers and successfully delivered three major projects on time and within budget.",
    tips: ["突出具体成就和数字", "语气要自信但不傲慢", "使用过去时描述经历"],
  },
  t1: {
    title: "At the Airport",
    category: "旅行出行",
    prompt: "Hello! I'm checking in for Flight AA120 to New York, departing at 3:45 PM. Here's my passport. I have two pieces of checked luggage and one carry-on.",
    tips: ["时间表达要清晰", "礼貌请求帮助", "行李相关词汇很重要"],
  },
  d1: {
    title: "Ordering Coffee",
    category: "日常生活",
    prompt: "Hi there! Could I get a medium cappuccino, not too hot please? And I'd also like one of those blueberry muffins. Is the muffin freshly baked today?",
    tips: ["温度偏好的表达方式", "'freshly baked' 是常用短语", "自然友好的语气"],
  },
  s1: {
    title: "Party Conversation",
    category: "社交娱乐",
    prompt: "Hey, I don't think we've met! I'm Alex. Are you a friend of Sarah's? I love the music at this party. Have you tried the food yet? Everything looks amazing!",
    tips: ["初次见面的开场白", "用问题带动对话", "表现出真诚的热情"],
  },
};

const defaultLesson = {
  title: "Free Practice",
  category: "自由练习",
  prompt: "Hello! I'd like to practice my English speaking skills today. I've been learning English for about two years and I'm really enjoying the process of becoming more fluent.",
  tips: ["放松心情，自然表达", "不必追求完美发音", "尽量用完整句子"],
};

type RecordingState = "idle" | "recording" | "analyzing" | "result";

const feedbackData = {
  overall: 82,
  pronunciation: 78,
  fluency: 85,
  accuracy: 88,
  rhythm: 76,
  improvements: [
    { word: "cappuccino", issue: "重音应在第三音节：cap-pu-CCI-no", correct: "/ˌkæpuˈtʃiːnoʊ/" },
    { word: "blueberry", issue: "注意双元音：/uː/ + /ɛ/", correct: "/ˈbluːˌbɛri/" },
  ],
  praise: "流利度很好！语速自然，句子连接流畅。",
};

function WaveBar({ delay, isRecording }: { delay: number; isRecording: boolean }) {
  return (
    <motion.div
      className="w-1.5 rounded-full"
      style={{ background: "linear-gradient(to top, #7C3AED, #EC4899)" }}
      animate={isRecording ? {
        height: [8, Math.random() * 32 + 12, 8],
        opacity: [0.6, 1, 0.6],
      } : { height: 8, opacity: 0.4 }}
      transition={{
        duration: 0.6 + Math.random() * 0.4,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

function CircularScore({ score, label, color }: { score: number; label: string; color: string }) {
  const r = 24;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-16 h-16">
        <svg viewBox="0 0 60 60" className="w-full h-full -rotate-90">
          <circle cx="30" cy="30" r={r} fill="none" stroke="#E5E7EB" strokeWidth="5" />
          <motion.circle
            cx="30" cy="30" r={r} fill="none"
            stroke={color} strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-gray-800">{score}</span>
        </div>
      </div>
      <span className="text-[11px] text-gray-500">{label}</span>
    </div>
  );
}

export function Speaking() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [state, setState] = useState<RecordingState>("idle");
  const [timer, setTimer] = useState(0);
  const [showTip, setShowTip] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const lesson = id ? (lessonData[id] || defaultLesson) : defaultLesson;

  useEffect(() => {
    if (state === "recording") {
      intervalRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (state !== "analyzing") setTimer(0);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [state]);

  useEffect(() => {
    if (state === "analyzing") {
      const t = setTimeout(() => setState("result"), 2500);
      return () => clearTimeout(t);
    }
  }, [state]);

  const handleRecord = () => {
    if (state === "idle") setState("recording");
    else if (state === "recording") setState("analyzing");
  };

  const handleReset = () => {
    setState("idle");
    setTimer(0);
  };

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="h-full flex flex-col bg-[#F5F4FF]" style={{ minHeight: "calc(min(844px, 100vh) - 28px)" }}>
      {/* Header */}
      <div
        className="px-5 pt-8 pb-4 flex items-center gap-3"
        style={{ background: "linear-gradient(160deg, #7C3AED, #9D4EDD)" }}
      >
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm active:scale-90 transition-transform"
        >
          <ArrowLeft size={18} color="white" />
        </button>
        <div className="flex-1">
          <p className="text-white/65 text-xs">{lesson.category}</p>
          <h3 className="text-white">{lesson.title}</h3>
        </div>
        <button className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Volume2 size={18} color="white" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4" style={{ scrollbarWidth: "none" }}>
        <AnimatePresence mode="wait">
          {(state === "idle" || state === "recording") && (
            <motion.div
              key="practice"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-4"
            >
              {/* Script Card */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-purple-600 font-semibold uppercase tracking-wide">朗读内容</span>
                  <button className="w-7 h-7 bg-purple-50 rounded-full flex items-center justify-center">
                    <Volume2 size={13} color="#7C3AED" />
                  </button>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{lesson.prompt}</p>
              </div>

              {/* Tips */}
              <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-100">
                <div className="flex items-center gap-1.5 mb-2">
                  <Lightbulb size={14} color="#D97706" />
                  <span className="text-xs text-amber-700 font-semibold">练习提示</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {lesson.tips.map((tip, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0" />
                      <p className="text-xs text-amber-800">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Waveform */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-500 font-medium">
                    {state === "recording" ? (
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        录音中 {formatTime(timer)}
                      </span>
                    ) : "点击麦克风开始录音"}
                  </span>
                  {state === "recording" && (
                    <span className="text-xs text-purple-500">{formatTime(timer)}</span>
                  )}
                </div>
                <div className="flex items-end justify-center gap-1 h-12">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <WaveBar key={i} delay={i * 0.04} isRecording={state === "recording"} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {state === "analyzing" && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-16 gap-5"
            >
              <div className="relative">
                <motion.div
                  className="w-24 h-24 rounded-full"
                  style={{ background: "linear-gradient(135deg, #7C3AED22, #EC489922)" }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <div
                  className="absolute inset-3 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Mic size={28} color="white" />
                  </motion.div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-gray-700 font-semibold">AI 正在分析你的发音...</p>
                <p className="text-gray-400 text-sm mt-1">请稍等片刻</p>
              </div>
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{ background: "#7C3AED" }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {state === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-4"
            >
              {/* Overall Score */}
              <div
                className="rounded-2xl p-5 text-center"
                style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
              >
                <p className="text-white/80 text-sm mb-1">综合评分</p>
                <motion.p
                  className="text-white font-bold"
                  style={{ fontSize: 52 }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                >
                  {feedbackData.overall}
                </motion.p>
                <p className="text-white/70 text-sm">优秀 🎉</p>
              </div>

              {/* Sub Scores */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <h4 className="text-gray-700 mb-4 text-sm">详细评分</h4>
                <div className="grid grid-cols-4 gap-3">
                  <CircularScore score={feedbackData.pronunciation} label="发音" color="#7C3AED" />
                  <CircularScore score={feedbackData.fluency} label="流利度" color="#EC4899" />
                  <CircularScore score={feedbackData.accuracy} label="准确度" color="#F59E0B" />
                  <CircularScore score={feedbackData.rhythm} label="韵律" color="#10B981" />
                </div>
              </div>

              {/* Praise */}
              <div className="bg-emerald-50 rounded-2xl p-3.5 flex items-start gap-2 border border-emerald-100">
                <CheckCircle size={16} color="#10B981" className="shrink-0 mt-0.5" />
                <p className="text-emerald-800 text-sm">{feedbackData.praise}</p>
              </div>

              {/* Improvements */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <h4 className="text-gray-700 mb-3 text-sm">需要改进</h4>
                {feedbackData.improvements.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 mb-3 last:mb-0">
                    <XCircle size={14} color="#EF4444" className="shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-gray-700">"{item.word}"</p>
                      <p className="text-xs text-gray-500">{item.issue}</p>
                      <p className="text-xs text-purple-600 font-medium mt-0.5">{item.correct}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2.5">
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 bg-white rounded-2xl border border-purple-200 text-purple-600 text-sm font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                >
                  <RotateCcw size={15} /> 再试一次
                </button>
                <button
                  onClick={() => navigate("/practice")}
                  className="flex-1 py-3 rounded-2xl text-white text-sm font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
                >
                  下一课 <ChevronRight size={15} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Record Button */}
      {state !== "result" && (
        <div className="px-5 py-5 bg-white/80 backdrop-blur-sm border-t border-gray-100">
          <div className="flex flex-col items-center gap-3">
            {state !== "analyzing" && (
              <p className="text-xs text-gray-400">
                {state === "idle" ? "准备好了吗？点击下方开始录音" : "再次点击停止录音"}
              </p>
            )}
            <div className="flex items-center gap-6">
              {state === "recording" && (
                <button
                  onClick={handleReset}
                  className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center active:scale-90 transition-transform"
                >
                  <RotateCcw size={18} color="#6B7280" />
                </button>
              )}
              <motion.button
                onClick={handleRecord}
                disabled={state === "analyzing"}
                className="relative flex items-center justify-center"
                whileTap={{ scale: 0.92 }}
              >
                {/* Pulse ring */}
                {state === "recording" && (
                  <motion.div
                    className="absolute rounded-full"
                    style={{ background: "rgba(124,58,237,0.2)", inset: -10 }}
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
                <div
                  className="w-18 h-18 rounded-full flex items-center justify-center shadow-xl"
                  style={{
                    width: 72, height: 72,
                    background: state === "recording"
                      ? "linear-gradient(135deg, #EF4444, #F97316)"
                      : state === "analyzing"
                        ? "#D1D5DB"
                        : "linear-gradient(135deg, #7C3AED, #EC4899)",
                    boxShadow: state === "recording"
                      ? "0 4px 24px rgba(239,68,68,0.5)"
                      : "0 4px 24px rgba(124,58,237,0.45)",
                  }}
                >
                  {state === "idle" && <Mic size={28} color="white" />}
                  {state === "recording" && <MicOff size={28} color="white" />}
                  {state === "analyzing" && (
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                      <Mic size={28} color="white" />
                    </motion.div>
                  )}
                </div>
              </motion.button>
              {state === "recording" && <div className="w-12 h-12" />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
