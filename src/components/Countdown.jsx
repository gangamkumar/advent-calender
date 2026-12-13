import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

function Countdown() {
  const getTimeLeft = () => {
    const christmas = new Date("2026-12-25T00:00:00").getTime();
    const now = Date.now();

    const difference = Math.max(christmas - now, 0);

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-20 px-5 text-center">

      <Clock className="mx-auto text-yellow-400 mb-5" size={35} />

      <p className="text-yellow-400 uppercase tracking-[4px] text-sm mb-4">
        The magic is almost here
      </p>

      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        Countdown to Christmas 🎄
      </h2>

      <div className="flex justify-center gap-3 md:gap-6 flex-wrap">

        {timeUnits.map((unit) => (
          <div
            key={unit.label}
            className="bg-[#123b2b] border border-yellow-400/20 rounded-2xl p-5 md:p-7 min-w-[75px] md:min-w-[110px]"
          >
            <h3 className="text-3xl md:text-5xl font-bold text-yellow-400">
              {String(unit.value).padStart(2, "0")}
            </h3>

            <p className="text-gray-400 mt-2 text-sm">
              {unit.label}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Countdown;