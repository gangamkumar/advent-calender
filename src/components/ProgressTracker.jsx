import { motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";

function ProgressTracker({ openedDays = [] }) {

  const progress = (openedDays.length / 24) * 100;

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">

      <div className="bg-[#123b2b] border border-yellow-400/20 rounded-3xl p-6 md:p-8">

        <div className="flex justify-between items-center mb-5">

          <div className="flex items-center gap-3">
            <Gift className="text-yellow-400" size={28} />

            <div>
              <h3 className="font-bold text-lg">
                Christmas Progress
              </h3>

              <p className="text-gray-400 text-sm">
                Your magical journey
              </p>
            </div>
          </div>

          <Sparkles className="text-yellow-400" size={25} />

        </div>

        <div className="flex justify-between text-sm mb-3">

          <span className="text-gray-300">
            Surprises discovered
          </span>

          <span className="text-yellow-400 font-bold">
            {openedDays.length} / 24
          </span>

        </div>

        <div className="w-full h-4 bg-black/30 rounded-full overflow-hidden">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-gradient-to-r from-yellow-600 to-yellow-300 rounded-full"
          />

        </div>

        <p className="text-center text-gray-400 text-sm mt-5">
          {openedDays.length === 24
            ? "You've discovered all the Christmas magic! 🎄"
            : `${24 - openedDays.length} more surprises waiting for you! 🎁`}
        </p>

      </div>

    </section>
  );
}

export default ProgressTracker;