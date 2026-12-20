import dayjs from '@/app/core/libs/dayjs';
import * as S from './styles';

const Copyright = () => {
  const year = dayjs().year();
  const owner = 'BO-RUEI CHEN';

  return (
    <S.Copyright>
      <small>© {year} {owner}</small>
    </S.Copyright>
  );
};

export default Copyright;
