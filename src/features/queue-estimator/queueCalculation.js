// Feature: Queue Estimator · owner 2411193
// Calculates estimated waiting time for students.

export function calculateEstimatedWait(openOrders, prepMinutes = 12) {
  return (openOrders.length + 1) * prepMinutes;
}