import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { start, pause, reset, tick } from "./store/timerSlice";

export default function App() {
  const dispatch = useDispatch();
  const { seconds, isRunning } = useSelector((s) => s.timer);

  const [theme, setTheme] = useState("dark");
  const [glow, setGlow] = useState(true);

  const formatTime = () => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  useEffect(() => {
    let interval = null;
    if (isRunning) interval = setInterval(() => dispatch(tick()), 1000);
    return () => clearInterval(interval);
  }, [isRunning, dispatch]);

  const progress = (seconds / 1500) * 100;

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 transition duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-br from-gray-900 via-purple-900 to-black"
          : "bg-gradient-to-br from-indigo-300 via-purple-200 to-pink-200"
      }`}
    >
      <div
        className={`w-[360px] backdrop-blur-xl border shadow-2xl rounded-3xl p-8 text-center animate-fadeIn transition ${
          theme === "dark"
            ? "bg-white/10 border-white/10"
            : "bg-white/60 border-black/10"
        }`}
      >
        <div className="relative w-48 h-48 mx-auto mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="85"
              stroke={theme === "dark" ? "#555" : "#ddd"}
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="96"
              cy="96"
              r="85"
              stroke={glow ? "#00e5ff" : "#4f46e5"}
              strokeWidth="12"
              fill="none"
              strokeDasharray={2 * Math.PI * 85}
              strokeDashoffset={(2 * Math.PI * 85 * (100 - progress)) / 100}
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1
              className={`text-4xl font-bold ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              {formatTime()}
            </h1>
          </div>
        </div>

        <div className="flex justify-center gap-5 mb-6">
          <button
            onClick={() => dispatch(start())}
            className="px-5 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white text-xl font-semibold shadow-lg transition"
          >
            ▶️
          </button>
          <button
            onClick={() => dispatch(pause())}
            className="px-5 py-3 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-semibold shadow-lg transition"
          >
            ⏸️
          </button>
          <button
            onClick={() => dispatch(reset())}
            className="px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-xl font-semibold shadow-lg transition"
          >
            🔁
          </button>
        </div>

        <div
          className={`text-sm tracking-wide mb-4 ${
            theme === "dark" ? "text-white/70" : "text-black/60"
          }`}
        >
          {isRunning ? "Timer Running..." : "Paused"}
        </div>

        <div className="flex flex-col gap-3 mt-6">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="py-2 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow"
          >
            Theme: {theme}
          </button>
          <button
            onClick={() => setGlow(!glow)}
            className="py-2 px-4 rounded-xl bg-pink-600 hover:bg-pink-700 text-white shadow"
          >
            Glow: {glow ? "On" : "Off"}
          </button>
        </div>
      </div>

      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.7s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}