import { useState } from "react";
import TimeSelector from "./components/TimeSelector";
import DurationSelector from "./components/DurationSelector";
import { calculateCheckoutTime } from "./utils/timeCalculator";
import LiveOfficeTimer from "./components/LiveOfficeTimer";

function App() {
  const [checkInHour, setCheckInHour] = useState(10);
  const [checkInMinute, setCheckInMinute] = useState(0);
  const [checkInPeriod, setCheckInPeriod] = useState<"AM" | "PM">("AM");
  const [workingHours, setWorkingHours] = useState(8);
  const [workingMinutes, setWorkingMinutes] = useState(31);
  const [breakHours, setBreakHours] = useState(0);
  const [breakMinutes, setBreakMinutes] = useState(30);

  const checkoutResult = calculateCheckoutTime({
    checkInHour,
    checkInMinute,
    checkInPeriod,
    workingHours,
    workingMinutes,
    breakHours,
    breakMinutes,
  });

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900 flex flex-col items-center justify-center">
      <section className="flex flex-col gap-4 sm:gap-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm mx-auto w-full max-w-xl">
        <div>
          <label className="bg-green-200 w-fit py-1 px-3 rounded-2xl text-xs mb-2 block font-medium text-slate-950">
            Check-In
          </label>
          <TimeSelector
            hour={checkInHour}
            minute={checkInMinute}
            period={checkInPeriod}
            onHourChange={setCheckInHour}
            onMinuteChange={setCheckInMinute}
            onPeriodChange={setCheckInPeriod}
          />
        </div>
        <div>
          <label className="bg-blue-200 w-fit py-1 px-3 rounded-2xl text-xs mb-2 block font-medium text-slate-950">
            Work
          </label>
          <DurationSelector
            hours={workingHours}
            minutes={workingMinutes}
            onHoursChange={setWorkingHours}
            onMinutesChange={setWorkingMinutes}
          />
        </div>
        <div>
          <label className="bg-orange-200 w-fit py-1 px-3 rounded-2xl text-xs mb-2 block font-medium text-slate-950">
            Break
          </label>
          <DurationSelector
            hours={breakHours}
            minutes={breakMinutes}
            onHoursChange={setBreakHours}
            onMinutesChange={setBreakMinutes}
          />
        </div>
        <LiveOfficeTimer
          checkInHour={checkInHour}
          checkInMinute={checkInMinute}
          checkInPeriod={checkInPeriod}
          workingHours={workingHours}
          workingMinutes={workingMinutes}
          breakHours={breakHours}
          breakMinutes={breakMinutes}
        />
        <div>
          <label className="bg-red-200 w-fit py-1 px-3 rounded-2xl text-sm mb-2 block font-medium text-slate-950">
            Check-Out
          </label>
          <div className="text-2xl font-bold text-green-700 rounded-xl bg-green-100 p-4 text-center">
            {checkoutResult.formattedTime}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
