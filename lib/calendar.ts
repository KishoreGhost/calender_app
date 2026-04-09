export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export type CalendarCell = {
  date: Date;
  dayNumber: number;
  inCurrentMonth: boolean;
  isToday: boolean;
  key: string;
};

type MonthTheme = {
  accent: string;
  accentSoft: string;
  glow: string;
  skyTop: string;
  skyBottom: string;
};

const MONTH_THEMES: MonthTheme[] = [
  { accent: "#48bbff", accentSoft: "rgba(72, 187, 255, 0.16)", glow: "rgba(72, 187, 255, 0.26)", skyTop: "#05070d", skyBottom: "#15233a" },
  { accent: "#58c8ff", accentSoft: "rgba(88, 200, 255, 0.16)", glow: "rgba(88, 200, 255, 0.28)", skyTop: "#040811", skyBottom: "#18314a" },
  { accent: "#6cd6ff", accentSoft: "rgba(108, 214, 255, 0.16)", glow: "rgba(108, 214, 255, 0.28)", skyTop: "#041018", skyBottom: "#1d4554" },
  { accent: "#80e0ff", accentSoft: "rgba(128, 224, 255, 0.18)", glow: "rgba(128, 224, 255, 0.3)", skyTop: "#06111b", skyBottom: "#215361" },
  { accent: "#9ce5ff", accentSoft: "rgba(156, 229, 255, 0.18)", glow: "rgba(156, 229, 255, 0.3)", skyTop: "#07111a", skyBottom: "#235867" },
  { accent: "#71d8f7", accentSoft: "rgba(113, 216, 247, 0.18)", glow: "rgba(113, 216, 247, 0.28)", skyTop: "#061118", skyBottom: "#1d4956" },
  { accent: "#4ccaf0", accentSoft: "rgba(76, 202, 240, 0.16)", glow: "rgba(76, 202, 240, 0.28)", skyTop: "#051018", skyBottom: "#183e54" },
  { accent: "#42b6f5", accentSoft: "rgba(66, 182, 245, 0.16)", glow: "rgba(66, 182, 245, 0.28)", skyTop: "#040d15", skyBottom: "#173550" },
  { accent: "#55a9ff", accentSoft: "rgba(85, 169, 255, 0.16)", glow: "rgba(85, 169, 255, 0.28)", skyTop: "#050914", skyBottom: "#1a2d49" },
  { accent: "#6aa4ff", accentSoft: "rgba(106, 164, 255, 0.16)", glow: "rgba(106, 164, 255, 0.3)", skyTop: "#050811", skyBottom: "#1b2741" },
  { accent: "#84b7ff", accentSoft: "rgba(132, 183, 255, 0.18)", glow: "rgba(132, 183, 255, 0.3)", skyTop: "#05070f", skyBottom: "#1a2537" },
  { accent: "#99c9ff", accentSoft: "rgba(153, 201, 255, 0.18)", glow: "rgba(153, 201, 255, 0.32)", skyTop: "#05070d", skyBottom: "#182131" },
];

export function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function shiftMonth(date: Date, delta: number) {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1);
}

export function getDaysInMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

export function formatMonthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatMonthName(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
  }).format(date);
}

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getMonthTheme(monthIndex: number) {
  return MONTH_THEMES[monthIndex % MONTH_THEMES.length];
}

export function buildMonthCells(monthDate: Date): CalendarCell[] {
  const firstDay = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1 - offset);
  const today = new Date();

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);

    return {
      date,
      dayNumber: date.getDate(),
      inCurrentMonth: date.getMonth() === monthDate.getMonth(),
      isToday:
        date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate(),
      key: toDateKey(date),
    };
  });
}
