import { useState } from "react";
import SurpriseModal from "./SurpriseModal";
import ProgressTracker from "./ProgressTracker";
import { surprises } from "../datas/surprises";
import CalendarDoor from "./CalenderDoor";

function AdventCalendar() {
  const [openedDays, setOpenedDays] = useState(() => {
    return JSON.parse(localStorage.getItem("openedDays") || "[]");
  });

  const [selectedSurprise, setSelectedSurprise] = useState(null);

  // December 1–24, 2026
  const now = new Date();
  const isDecember2026 =
    now.getFullYear() === 2026 && now.getMonth() === 11;

  const unlockedDay = isDecember2026
    ? Math.min(now.getDate(), 24)
    : now.getFullYear() > 2026 ? 24 : 0;

  const handleOpen = (day) => {
    if (day > unlockedDay) return;

    const surprise = surprises.find((item) => item.day === day);

    setSelectedSurprise(surprises);

    if (!openedDays.includes(day)) {
      const updatedDays = [...openedDays, day];

      setOpenedDays(updatedDays);

      localStorage.setItem(
        "openedDays",
        JSON.stringify(updatedDays)
      );
    }
  };

  return (
    <section id="calendar" className="px-5 md:px-16 py-24">

      <div className="text-center mb-14">

        <p className="text-yellow-400 tracking-[4px] uppercase text-sm mb-4">
          ✨ Open a little happiness ✨
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Your Christmas Calendar
        </h2>

        <p className="text-gray-400 mt-4">
          24 days, 24 surprises, endless Christmas magic.
        </p>

      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-6">

        {Array.from({ length: 24 }, (_, index) => {
          const day = index + 1;

          return (
            <CalendarDoor
              key={day}
              day={day}
              opened={openedDays.includes(day)}
              locked={day > unlockedDay}
              onClick={() => handleOpen(day)}
            />
          );
        })}

      </div>
<ProgressTracker openedDays={openedDays} />
      <SurpriseModal
        surprise={selectedSurprise}
        onClose={() => setSelectedSurprise(null)}
      />

    </section>
  );
}

export default AdventCalendar;