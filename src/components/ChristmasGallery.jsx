import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const galleryItems = [
  { emoji: "🎄", title: "Christmas Tree", color: "from-green-900 to-green-600" },
  { emoji: "🎁", title: "Gift of Joy", color: "from-red-900 to-red-600" },
  { emoji: "⛄", title: "Snowman", color: "from-blue-900 to-blue-600" },
  { emoji: "🦌", title: "Santa's Reindeer", color: "from-amber-900 to-amber-600" },
  { emoji: "🔔", title: "Christmas Bells", color: "from-yellow-900 to-yellow-600" },
  { emoji: "❄️", title: "Winter Wonderland", color: "from-sky-900 to-sky-600" },
];

function ChristmasGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="px-5 md:px-16 py-24">

      <div className="text-center mb-12">
        <p className="text-yellow-400 uppercase tracking-[4px] text-sm mb-4">
          Festive memories
        </p>

        <h2 className="text-4xl font-bold">
          Christmas Gallery 📸
        </h2>

        <p className="text-gray-400 mt-4">
          A little collection of Christmas happiness.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-5">

        {galleryItems.map((item, index) => (
          <motion.button
            key={item.title}
            whileHover={{ scale: 1.04, y: -5 }}
            onClick={() => setSelected(item)}
            className={`aspect-square rounded-3xl bg-gradient-to-br ${item.color} border border-white/10 flex flex-col items-center justify-center gap-4`}
          >
            <span className="text-6xl md:text-7xl">
              {item.emoji}
            </span>

            <span className="font-semibold text-white">
              {item.title}
            </span>
          </motion.button>
        ))}

      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-5"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-md w-full aspect-square rounded-3xl bg-gradient-to-br ${selected.color} flex flex-col items-center justify-center`}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5"
                aria-label="Close gallery preview"
              >
                <X size={26} />
              </button>

              <span className="text-8xl mb-5">
                {selected.emoji}
              </span>

              <h3 className="text-2xl font-bold">
                {selected.title}
              </h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default ChristmasGallery;