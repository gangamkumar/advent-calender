import { motion } from "framer-motion";
import { Lock, Gift, Check } from "lucide-react";

function CalendarDoor({ day, opened, locked, onClick }) {
  return (
    <motion.button
      whileHover={!locked ? { scale: 1.07, y: -5 } : {}}
      whileTap={!locked ? { scale: 0.95 } : {}}
      onClick={onClick}
      disabled={locked}
      className={`
        relative aspect-square rounded-2xl
        flex flex-col items-center justify-center
        border border-yellow-400/20
        shadow-xl transition-all duration-300
        overflow-hidden
        ${
          locked
            ? "bg-gray-800/80 opacity-60 cursor-not-allowed"
            : opened
            ? "bg-[#1c4634]"
            : "bg-gradient-to-br from-red-700 to-red-950 hover:shadow-yellow-400/20"
        }
      `}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-full bg-yellow-400/20" />

      <div className="absolute top-1/2 left-0 w-full h-3 bg-yellow-400/20 -translate-y-1/2" />

      <div className="relative z-10 flex flex-col items-center gap-2">

        {locked ? (
          <Lock size={22} className="text-gray-400" />
        ) : opened ? (
          <Check size={24} className="text-green-300" />
        ) : (
          <Gift size={28} className="text-yellow-300" />
        )}

        <span className="text-3xl font-bold text-yellow-100">
          {day}
        </span>

        <span className="text-xs text-yellow-200/80">
          {locked ? "Locked" : opened ? "Opened" : "Open me!"}
        </span>

      </div>
    </motion.button>
  );
}

export default CalendarDoor;