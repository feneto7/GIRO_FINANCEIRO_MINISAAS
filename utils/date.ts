import { addDays, format, isAfter, isBefore, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

/**
 * Formats a Date or timestamp to "Abril 2026"
 */
export function formatMonth(date: Date | number): string {
  const d = typeof date === 'number' ? new Date(date) : date;
  return format(d, 'MMMM yyyy', { locale: ptBR });
}

/**
 * Formats to short month/year "Abr/26"
 */
export function formatMonthShort(date: Date | number): string {
  const d = typeof date === 'number' ? new Date(date) : date;
  return format(d, "MMM/yy", { locale: ptBR });
}

/**
 * Formats a unix timestamp to "DD/MM/YYYY"
 */
export function formatDate(timestamp: number): string {
  return format(new Date(timestamp), 'dd/MM/yyyy');
}

/**
 * Returns the unix timestamp (ms) N days from now
 */
export function addDaysToTimestamp(timestamp: number, days: number): number {
  return addDays(new Date(timestamp), days).getTime();
}

/**
 * Checks if a due_date timestamp is before today (overdue)
 */
export function isOverdue(dueDateTimestamp: number): boolean {
  const today = startOfDay(new Date());
  const dueDate = startOfDay(new Date(dueDateTimestamp));
  return isBefore(dueDate, today);
}

/**
 * Returns start-of-month and end-of-month timestamps for filtering
 */
export function getMonthRange(year: number, month: number): { start: number; end: number } {
  const start = new Date(year, month, 1).getTime();
  const end = new Date(year, month + 1, 0, 23, 59, 59, 999).getTime();
  return { start, end };
}

/**
 * Returns { year, month } for current date
 */
export function getCurrentYearMonth(): { year: number; month: number } {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
}

/**
 * Navigate months: add or subtract months, returning { year, month }
 */
export function navigateMonth(
  year: number,
  month: number,
  direction: 1 | -1
): { year: number; month: number } {
  let newMonth = month + direction;
  let newYear = year;
  if (newMonth > 11) {
    newMonth = 0;
    newYear += 1;
  } else if (newMonth < 0) {
    newMonth = 11;
    newYear -= 1;
  }
  return { year: newYear, month: newMonth };
}
