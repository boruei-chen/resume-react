import type { PayloadAction } from '@reduxjs/toolkit';
import type { Info as HeaderInfo } from '@/app/shared/layouts/Header/types';
import type { SectionInfo as MainPageSectionInfo, SectionIdEnum as MainPageSectionIdEnum } from '@/app/features/Main/types';

export interface SharedState {
  header: HeaderState;
  mainPage: MainPageState;
}

interface HeaderState {
  info: HeaderInfo | null;
  fixed: boolean;
  fixedVisible: boolean;
  fixedTransition: boolean;
  activeNav: MainPageSectionIdEnum | null;
  menuVisible: boolean;
}

interface MainPageState {
  sectionInfoList: MainPageSectionInfo[];
}

export type SetHeaderStateAction = PayloadAction<Partial<SharedState['header']>>;
export type SetMainPageStateAction = PayloadAction<Partial<SharedState['mainPage']>>;
