// Feature: Opening Hours and Sold Out · owner 2413929
//  open/closed state and sold-out rules.

export function parseTime(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return null;
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function getCurrentMinutes(now = new Date()) {
  return now.getHours() * 60 + now.getMinutes();
}

export function isWithinHours(vendor, now = new Date()) {
  // If vendor has no structured open/close times, fall back to manual isOpen toggle or true
  if (!vendor) return false;

  const openTimeStr = vendor.openTime;
  const closeTimeStr = vendor.closeTime;

  // If structured hours are not set, fall back to vendor.isOpen (or true if missing)
  if (!openTimeStr || !closeTimeStr) {
    return vendor.isOpen ?? true;
  }

  const openMins = parseTime(openTimeStr);
  const closeMins = parseTime(closeTimeStr);

  if (openMins === null || closeMins === null) {
    return vendor.isOpen ?? true;
  }

  const currentMins = getCurrentMinutes(now);

  // Handle normal range (e.g. 08:00 to 22:00) vs overnight range (e.g. 22:00 to 04:00)
  if (openMins <= closeMins) {
    return currentMins >= openMins && currentMins <= closeMins;
  } else {
    // Overnight
    return currentMins >= openMins || currentMins <= closeMins;
  }
}

export function effectiveOpen(vendor, now = new Date()) {
  const hoursOk = isWithinHours(vendor, now);
  const manualOpen = vendor?.isOpen ?? true;
  // Closed if either hours say closed OR manual switch is turned off
  return hoursOk && manualOpen;
}

export function isSoldOut(item) {
  return item?.soldOut === true || item?.available === false;
}

export function validateHours({ openTime, closeTime }) {
  const openMins = parseTime(openTime);
  const closeMins = parseTime(closeTime);

  if (openMins === null) return "Enter a valid opening time (e.g. 08:00).";
  if (closeMins === null) return "Enter a valid closing time (e.g. 22:00).";
  return null;
}
