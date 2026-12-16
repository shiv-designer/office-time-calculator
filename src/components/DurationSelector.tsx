import type { ChangeEvent } from "react";

interface DurationSelectorProps {
  hours: number;
  minutes: number;
  onHoursChange: (value: number) => void;
  onMinutesChange: (value: number) => void;
}

function DurationSelector({
  hours,
  minutes,
  onHoursChange,
  onMinutesChange,
}: DurationSelectorProps) {
  const hourOptions = Array.from({ length: 25 }, (_, i) => i);
  const minuteOptions = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6">
      <div>
        <select
          value={hours}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            onHoursChange(Number(e.target.value))
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
        >
          {hourOptions.map((item) => (
            <option key={item} value={item}>
              {String(item).padStart(2, "0")}
            </option>
          ))}
        </select>
      </div>

      <div>
        <select
          value={minutes}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            onMinutesChange(Number(e.target.value))
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
        >
          {minuteOptions.map((item) => (
            <option key={item} value={item}>
              {String(item).padStart(2, "0")}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default DurationSelector;
