import { ReturnCodesEnum } from '@/app/bff/enums/codes';

export interface ResponseHeader {
  returnCode: ReturnCodesEnum;
  returnMessage: string;
}

export interface BaseResponse<T> {
  responseHeader: ResponseHeader;
  transferResponse: T;
}
