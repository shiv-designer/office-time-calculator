import type { ChangeEvent } from "react";

interface TimeSelectorProps {
  hour: number;
  minute: number;
  period: "AM" | "PM";
  onHourChange: (value: number) => void;
  onMinuteChange: (value: number) => void;
  onPeriodChange: (value: "AM" | "PM") => void;
}

function TimeSelector({
  hour,
  minute,
  period,
  onHourChange,
  onMinuteChange,
  onPeriodChange,
}: TimeSelectorProps) {
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-6">
      <select
        value={hour}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          onHourChange(Number(e.target.value))
        }
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
      >
        {hours.map((item) => (
          <option key={item} value={item}>
            {String(item).padStart(2, "0")}
          </option>
        ))}
      </select>
      <select
        value={minute}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          onMinuteChange(Number(e.target.value))
        }
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
      >
        {minutes.map((item) => (
          <option key={item} value={item}>
            {String(item).padStart(2, "0")}
          </option>
        ))}
      </select>
      <select
        value={period}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          onPeriodChange(e.target.value as "AM" | "PM")
        }
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
      >
        <option value="AM">AM</option>
        <option value="PM">PM</option>
      </select>
    </div>
  );
}

export default TimeSelector;
