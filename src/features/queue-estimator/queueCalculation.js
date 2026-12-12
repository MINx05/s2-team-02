// Feature: Queue Estimator · owner 2411193
// Calculates estimated waiting time for students.

export function calculateEstimatedWait(openOrders, prepMinutes = 12) {
  const validPrepMinutes =
    Number.isFinite(prepMinutes) && prepMinutes > 0
      ? prepMinutes
      : 12;

  return (openOrders.length + 1) * validPrepMinutes;
}