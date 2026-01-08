import dayjs from 'dayjs';

/**
 * 计算离世天数
 */
export function getDaysSincePassing(passingDate: string): number {
  const passing = dayjs(passingDate);
  const today = dayjs();
  return today.diff(passing, 'day');
}

/**
 * 计算在世天数（如果还未离世）
 */
export function getDaysAlive(birthDate: string, passingDate: string): number {
  const birth = dayjs(birthDate);
  const passing = dayjs(passingDate);
  return passing.diff(birth, 'day');
}

/**
 * 格式化日期显示
 */
export function formatDate(date: string | Date): string {
  return dayjs(date).format('YYYY年MM月DD日');
}

/**
 * 获取今天的日期字符串 YYYY-MM-DD
 */
export function getTodayString(): string {
  return dayjs().format('YYYY-MM-DD');
}

