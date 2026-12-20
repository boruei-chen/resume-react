import dayjs from '@/app/core/libs/dayjs';

const calculateRangeDate = (startDate: string, endDate: string) => {
  const momentStartDate = startDate ? dayjs(startDate, 'YYYY/MM') : dayjs();
  const momentEndDate = endDate ? dayjs(endDate, 'YYYY/MM') : dayjs();
  const diff = momentEndDate.diff(momentStartDate, 'months');
  const years = Math.floor(diff / 12);
  const months = diff % 12;
  return `${years} 年 ${months} 個月`;
};

export default {
  calculateRangeDate,
};
