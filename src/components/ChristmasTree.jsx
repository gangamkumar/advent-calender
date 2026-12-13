import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Star } from "lucide-react";

const ornaments = ["🔴", "🔵", "🟡", "🎀", "❄️", "✨", "🟢"];

function ChristmasTree() {
  const [decorations, setDecorations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("treeDecorations")) || [];
    } catch {
      return [];
    }
  });

  const addDecoration = (ornament) => {
    const positions = [
      { top: "25%", left: "50%" },
      { top: "38%", left: "35%" },
      { top: "38%", left: "65%" },
      { top: "52%", left: "45%" },
      { top: "52%", left: "60%" },
      { top: "67%", left: "30%" },
      { top: "67%", left: "70%" },
      { top: "80%", left: "48%" },
      { top: "80%", left: "62%" },
      { top: "45%", left: "50%" },
      { top: "60%", left: "38%" },
      { top: "73%", left: "55%" },
    ];

    if (decorations.length >= positions.length) return;

    const updated = [
      ...decorations,
      {
        emoji: ornament,
        ...positions[decorations.length],
      },
    ];

    setDecorations(updated);
    localStorage.setItem("treeDecorations", JSON.stringify(updated));
  };

  const resetTree = () => {
    setDecorations([]);
    localStorage.removeItem("treeDecorations");
  };

  return (
    <section id="wonderland" className="py-24 px-5 text-center">

      <p className="text-yellow-400 uppercase tracking-[4px] text-sm mb-4">
        Make it magical
      </p>

      <h2 className="text-4xl font-bold mb-4">
        Decorate Your Christmas Tree 🎄
      </h2>

      <p className="text-gray-400 mb-10">
        Choose decorations and create your own Christmas tree!
      </p>

      <div className="relative mx-auto w-72 h-[380px]">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 text-yellow-300 text-5xl z-20">
          ⭐
        </div>

        <div className="absolute top-12 left-1/2 -translate-x-1/2 text-green-600 text-[220px] leading-none">
          ▲
        </div>

        <div className="absolute top-[130px] left-1/2 -translate-x-1/2 text-green-600 text-[190px] leading-none">
          ▲
        </div>

        <div className="absolute top-[230px] left-1/2 -translate-x-1/2 text-green-700 text-[180px] leading-none">
          ▲
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-12 bg-amber-800 rounded-b-lg" />

        {decorations.map((item, index) => (
          <motion.span
            key={index}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute z-20 text-2xl"
            style={{
              top: item.top,
              left: item.left,
            }}
          >
            {item.emoji}
          </motion.span>
        ))}

      </div>

      <div className="flex justify-center flex-wrap gap-3 mt-8">

        {ornaments.map((ornament, index) => (
          <button
            key={index}
            onClick={() => addDecoration(ornament)}
            className="bg-white/10 hover:bg-white/20 rounded-xl p-4 text-2xl transition"
          >
            {ornament}
          </button>
        ))}

      </div>

      <button
        onClick={resetTree}
        className="inline-flex items-center gap-2 mt-7 text-sm text-gray-400 hover:text-yellow-400"
      >
        <RotateCcw size={16} />
        Reset Tree
      </button>

    </section>
  );
}

export default ChristmasTree;