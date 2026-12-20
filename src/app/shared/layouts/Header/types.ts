import { SectionIdEnum as MainPageSectionIdEnum } from '@/app/features/Main/types';

export interface Props {
  onNavChange: (targetSectionId: MainPageSectionIdEnum) => void;
}

export interface Info {
  height: number;
}
