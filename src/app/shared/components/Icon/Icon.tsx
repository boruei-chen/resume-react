import assetsService from '@/app/core/services/assets';
import type { Props } from './types';
import * as S from './styles';

const Icon = (props: Props) => {
  const { name, color, width, height, ...restProps } = props;
  const imageName = `${name}${color ? `--${color}` : ''}.png`;

  return (
    <S.Icon {...restProps} $width={width} $height={height} $backgroundImage={assetsService.resolveImage(`common/${imageName}`)} />
  );
};

export default Icon;
