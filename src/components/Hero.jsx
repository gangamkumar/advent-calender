import { motion } from "framer-motion";
import { Gift, Snowflake } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex items-center justify-center text-center px-6 overflow-hidden"
    >

      {/* Background decorations */}

      <div className="absolute top-20 left-10 text-green-300/30">
        <Snowflake size={45} />
      </div>

      <div className="absolute bottom-20 right-10 text-yellow-300/30">
        <Snowflake size={55} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-3xl relative z-10"
      >

        <p className="text-yellow-400 tracking-[5px] uppercase text-sm mb-6">
          ✨ The most wonderful time of the year ✨
        </p>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          24 Days of
          <span className="block text-yellow-400 mt-2">
            Christmas Magic
          </span>
        </h1>

        <p className="text-gray-300 mt-7 text-lg max-w-xl mx-auto leading-relaxed">
          Open a little surprise every day and experience
          the magic, joy and happiness of Christmas.
        </p>

        <motion.a
          href="#calendar"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-3 mt-10 px-8 py-4 bg-yellow-400 text-green-950 font-bold rounded-full shadow-lg shadow-yellow-400/20"
        >
          <Gift size={20} />
          Explore the Calendar
        </motion.a>

      </motion.div>

    </section>
  );
}

export default Hero;