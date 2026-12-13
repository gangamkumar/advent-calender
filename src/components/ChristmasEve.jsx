import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";

function ChristmasEve() {
  const [opened, setOpened] = useState(false);

  const today = new Date();
  const isChristmasEve =
    today.getMonth() === 11 &&
    today.getDate() >= 24;

  return (
    <section className="py-24 px-5 text-center relative overflow-hidden">

      <div className="max-w-3xl mx-auto bg-gradient-to-br from-red-950 via-green-950 to-[#071c16] border border-yellow-400/30 rounded-[35px] p-10 md:p-16">

        <Sparkles className="mx-auto text-yellow-400 mb-5" size={40} />

        <p className="text-yellow-400 uppercase tracking-[4px] text-sm mb-5">
          December 24 · A special surprise
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-5">
          Christmas Eve Magic
        </h2>

        <p className="text-gray-300 mb-10">
          One final gift, filled with love, joy and Christmas magic.
        </p>

        {!opened ? (
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpened(true)}
            disabled={!isChristmasEve}
            className={`mx-auto flex flex-col items-center gap-4 ${
              isChristmasEve ? "cursor-pointer" : "opacity-50 cursor-not-allowed"
            }`}
          >
            <motion.span
              animate={isChristmasEve ? { y: [0, -12, 0] } : {}}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-8xl"
            >
              🎁
            </motion.span>

            <span className="bg-yellow-400 text-green-950 font-bold rounded-full px-8 py-4">
              {isChristmasEve ? "Open Your Grand Gift" : "Unlocks December 24"}
            </span>
          </motion.button>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5"
            >
              <div className="text-7xl">🎄🎅🎁</div>

              <h3 className="text-3xl font-bold text-yellow-300">
                Merry Christmas!
              </h3>

              <p className="text-gray-200 text-lg leading-relaxed">
                May your home be filled with laughter, your heart
                with love, and your life with endless happiness.
                Wishing you a magical Christmas! ❤️
              </p>

              <div className="text-3xl">
                ✨ ❄️ ⭐ ❄️ ✨
              </div>
            </motion.div>
          </AnimatePresence>
        )}

      </div>

    </section>
  );
}

export default ChristmasEve;