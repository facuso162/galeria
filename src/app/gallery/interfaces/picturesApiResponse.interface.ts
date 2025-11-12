export interface GetPicturesAPIResponse {
  success: boolean;
  data?: GetPicturesAPIResponseData;
  error?: string;
}

export interface UploadPictureImageAPIResponse {
  success: boolean;
  data?: UploadPictureImageAPIResponseData;
  error?: string;
}

export interface PostPictureAPIResponse {
  success: boolean;
  data?: PostPictureAPIResponseData;
  error?: string;
}

export interface GetPicturesAPIResponseData {
  page: number;
  limit: number;
  total: number;
  hasNext: boolean;
  results: Result[];
}

export interface UploadPictureImageAPIResponseData {
  url: string;
}

export interface PostPictureAPIResponseData {
  id: string;
  title: string;
  description: string;
  url: string;
  creationDate: string;
}

export interface Result {
  id: string;
  url: string;
  title: string;
  description: string;
  creationDate: Date;
}
