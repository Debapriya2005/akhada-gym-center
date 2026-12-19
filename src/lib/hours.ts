import { site, type HoursRow, type SchemaDay } from "@/content/site";

const DAYS: SchemaDay[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** "16:00" → "4:00 PM" */
export function to12h(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function slotsFor(day: SchemaDay) {
  return (site.hours as HoursRow[])
    .flatMap((h) => h.schema)
    .filter((s) => s.days.includes(day))
    .map((s) => ({ opens: toMin(s.opens), closes: toMin(s.closes), raw: s }))
    .sort((a, b) => a.opens - b.opens);
}

/** Current day/minute in the gym's timezone (India), regardless of the visitor's device. */
function nowInIndia(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  return { day: get("weekday") as SchemaDay, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenStatus = { open: boolean; text: string };

/** Live open/closed status derived from `site.hours`. */
export function openStatus(date = new Date()): OpenStatus {
  const { ui } = site;
  const { day, minutes } = nowInIndia(date);
  const today = slotsFor(day);

  const current = today.find((s) => minutes >= s.opens && minutes < s.closes);
  if (current) return { open: true, text: ui.closesAt(to12h(current.raw.closes)) };

  const later = today.find((s) => s.opens > minutes);
  if (later) return { open: false, text: ui.opensAt(to12h(later.raw.opens)) };

  const tomorrow = slotsFor(DAYS[(DAYS.indexOf(day) + 1) % 7])[0];
  return { open: false, text: tomorrow ? ui.opensTomorrow(to12h(tomorrow.raw.opens)) : ui.closedNow };
}
