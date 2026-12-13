import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

function SurpriseModal({ surprise, onClose }) {
  return (
    <AnimatePresence>
      {surprise && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5"
          onClick={onClose}
        >

          <motion.div
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            transition={{ type: "spring", damping: 15 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-[#123b2b] border border-yellow-400/30 rounded-3xl p-8 text-center shadow-2xl"
          >

            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-gray-300 hover:text-white"
            >
              <X size={24} />
            </button>

            <Sparkles className="mx-auto text-yellow-400 mb-4" size={35} />

            <div className="text-6xl mb-5">
              {surprise.icon}
            </div>

            <p className="text-yellow-400 text-sm tracking-widest uppercase mb-3">
              Day {surprise.day} Surprise
            </p>

            <h2 className="text-3xl font-bold text-white mb-5">
              {surprise.title}
            </h2>

            <p className="text-gray-300 leading-relaxed text-lg">
              {surprise.content}
            </p>

            <button
              onClick={onClose}
              className="mt-8 px-8 py-3 rounded-full bg-yellow-400 text-green-950 font-bold hover:bg-yellow-300"
            >
              Lovely! ❤️
            </button>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SurpriseModal;