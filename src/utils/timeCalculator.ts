interface TimeCalculatorProps {
  checkInHour: number;
  checkInMinute: number;
  checkInPeriod: "AM" | "PM";
  workingHours: number;
  workingMinutes: number;
  breakHours: number;
  breakMinutes: number;
}

export function calculateCheckoutTime({
  checkInHour,
  checkInMinute,
  checkInPeriod,
  workingHours,
  workingMinutes,
  breakHours,
  breakMinutes,
}: TimeCalculatorProps) {
  // Convert check-in time into 24-hour format
  let hour24 = checkInHour % 12;

  if (checkInPeriod === "PM") {
    hour24 += 12;
  }

  // Convert everything into total minutes
  const checkInTotalMinutes = hour24 * 60 + checkInMinute;

  const totalWorkingMinutes = workingHours * 60 + workingMinutes;

  const selectedBreakMinutes = breakHours * 60 + breakMinutes;

  // Minimum break is 30 minutes
  const actualBreakMinutes = Math.max(selectedBreakMinutes, 30);

  // Calculate checkout time
  const checkoutTotalMinutes =
    checkInTotalMinutes + totalWorkingMinutes + actualBreakMinutes;

  // Handle next-day checkout
  const checkoutMinutes = checkoutTotalMinutes % 1440;

  const checkoutHour24 = Math.floor(checkoutMinutes / 60);
  const checkoutMinute = checkoutMinutes % 60;

  // Convert to 12-hour format
  const period = checkoutHour24 >= 12 ? "PM" : "AM";

  const checkoutHour12 = checkoutHour24 % 12 || 12;

  const formattedTime =
    `${String(checkoutHour12).padStart(2, "0")}:` +
    `${String(checkoutMinute).padStart(2, "0")} ${period}`;

  return {
    formattedTime,
    actualBreakMinutes,
    isMinimumBreakApplied: selectedBreakMinutes < 30,
  };
}
