import Copyright from '@/app/shared/components/Copyright';
import avatar from '@/assets/images/personal/avatar/Boruei-Chen.png';
import * as S from './styles';

const Footer = () => (
  <S.Footer>
    <S.Footer.Inner>
      <S.Footer.Creator>
        <span>Created by</span>
        <S.Footer.CreatorAvatar src={avatar} name="BO-RUEI CHEN" width={45} height={45} />
      </S.Footer.Creator>
    </S.Footer.Inner>
    <Copyright />
  </S.Footer>
);

export default Footer;
