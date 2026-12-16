import { useEffect, useState } from "react";

interface LiveOfficeTimerProps {
  checkInHour: number;
  checkInMinute: number;
  checkInPeriod: "AM" | "PM";
  workingHours: number;
  workingMinutes: number;
  breakHours: number;
  breakMinutes: number;
}

function LiveOfficeTimer({
  checkInHour,
  checkInMinute,
  checkInPeriod,
  workingHours,
  workingMinutes,
  breakHours,
  breakMinutes,
}: LiveOfficeTimerProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Convert selected check-in time to minutes
  let startHour = checkInHour % 12;

  if (checkInPeriod === "PM") {
    startHour += 12;
  }

  const checkInTotalMinutes = startHour * 60 + checkInMinute;

  // Current time
  const currentTotalMinutes =
    currentTime.getHours() * 60 + currentTime.getMinutes();

  // Selected working duration
  const totalWorkingMinutes = workingHours * 60 + workingMinutes;

  // Selected break duration (minimum 30 minutes)
  const selectedBreakMinutes = breakHours * 60 + breakMinutes;

  const actualBreakMinutes = Math.max(selectedBreakMinutes, 30);

  // Elapsed time since check-in
  const elapsedMinutes = Math.max(0, currentTotalMinutes - checkInTotalMinutes);

  // Working time excludes the selected break duration
  const completedMinutes = Math.min(
    Math.max(0, elapsedMinutes - actualBreakMinutes),
    totalWorkingMinutes,
  );

  const remainingMinutes = Math.max(0, totalWorkingMinutes - completedMinutes);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return `${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="flex flex-col justify-between items-center gap-1 border border-slate-200 rounded-xl bg-white p-4 shadow-sm">
        <label className="bg-green-200 w-fit py-1 px-3 rounded-2xl text-xs block font-medium text-slate-950">
          Work Completed
        </label>
        <h3 className="mt-2 text-xl font-bold text-green-700">
          {formatDuration(completedMinutes)}
        </h3>
      </div>

      <div className="flex flex-col justify-between items-center gap-1 border border-slate-200 rounded-xl bg-white p-4 shadow-sm">
        <label className="bg-red-200 w-fit py-1 px-3 rounded-2xl text-xs block font-medium text-slate-950">
          Work Remaining
        </label>
        <h3 className="mt-2 text-xl font-bold text-red-700">
          {formatDuration(remainingMinutes)}
        </h3>
      </div>
    </div>
  );
}

export default LiveOfficeTimer;
