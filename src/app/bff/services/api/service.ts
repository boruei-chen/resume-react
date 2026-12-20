import axios from 'axios';
import transferService from '@/app/bff/services/transfer';
import type { BaseResponse } from '@/app/bff/models/base';
import type { MainPageDataResp } from '@/app/bff/models/sources/mainPageData';

export default {
  fetchMainPageData: async () => {
    return axios.get<BaseResponse<MainPageDataResp>>(`${import.meta.env.BASE_URL}sources/main-page-data.json`)
      .then(response => transferService.checkHttpResponse(response) ? response.data.transferResponse : null);
  },
};
