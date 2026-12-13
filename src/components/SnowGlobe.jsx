import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Snowflake } from "lucide-react";

function SnowGlobe() {
  const [shaking, setShaking] = useState(false);

  const shakeGlobe = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 1200);
  };

  return (
    <section className="py-20 px-5 text-center">

      <Snowflake className="mx-auto text-yellow-400 mb-5" size={35} />

      <h2 className="text-4xl font-bold mb-4">
        A Little Winter Magic
      </h2>

      <p className="text-gray-400 mb-10">
        Click the snow globe and watch the magic happen.
      </p>

      <motion.button
        onClick={shakeGlobe}
        animate={shaking ? {
          rotate: [0, -8, 8, -8, 8, 0],
        } : {}}
        transition={{ duration: 0.7 }}
        className="relative mx-auto w-64 h-64 rounded-full border-8 border-blue-100/30 bg-gradient-to-b from-blue-300/20 to-blue-900/40 shadow-[0_0_60px_rgba(147,197,253,0.2)] overflow-hidden"
      >

        <div className="absolute bottom-0 w-full h-16 bg-white/20 rounded-b-full" />

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-7xl">
          🏠
        </div>

        <div className="absolute bottom-7 left-10 text-4xl">
          🎄
        </div>

        <div className="absolute bottom-7 right-10 text-4xl">
          🎄
        </div>

        <AnimatePresence>
          {shaking && Array.from({ length: 30 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{
                opacity: 0,
                y: -100,
                x: Math.random() * 220 - 110,
              }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: [0, 220],
                rotate: 360,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.2,
                delay: Math.random() * 0.4,
              }}
              className="absolute top-10 left-1/2 text-white text-xl pointer-events-none"
            >
              ❄
            </motion.span>
          ))}
        </AnimatePresence>

      </motion.button>

      <p className="mt-8 text-yellow-300 text-sm">
        ✨ Tap to shake the snow globe ✨
      </p>

    </section>
  );
}

export default SnowGlobe;