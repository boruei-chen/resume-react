import dayjs from '@/app/core/libs/dayjs';

const calculateDuration = (startDate: string, endDate: string | null) => {
  const start = (startDate ? dayjs(startDate, 'YYYY/MM') : dayjs()).startOf('month');
  const end = (endDate ? dayjs(endDate, 'YYYY/MM') : dayjs()).startOf('month');
  const diff = end.diff(start, 'month') + 1;
  const years = Math.floor(diff / 12);
  const months = diff % 12;
  return `${years} 年 ${months} 個月`;
};

export default {
  calculateDuration,
};
