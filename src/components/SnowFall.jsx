import { motion } from "framer-motion";

const snowflakes = Array.from({ length: 35 }, (_, index) => ({
  id: index,
  left: (index * 37) % 100,
  delay: (index * 0.7) % 8,
  duration: 7 + (index % 7),
  size: 8 + (index % 10),
}));

function Snowfall() {
  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">

      {snowflakes.map((snow) => (
        <motion.span
          key={snow.id}
          initial={{ y: "-5vh", opacity: 0 }}
          animate={{
            y: "105vh",
            opacity: [0, 0.8, 0.8, 0],
            x: [0, 25, -20, 15, 0],
          }}
          transition={{
            duration: snow.duration,
            repeat: Infinity,
            delay: snow.delay,
            ease: "linear",
          }}
          className="absolute text-white"
          style={{
            left: `${snow.left}%`,
            fontSize: `${snow.size}px`,
          }}
        >
          ❄
        </motion.span>
      ))}

    </div>
  );
}

export default Snowfall;