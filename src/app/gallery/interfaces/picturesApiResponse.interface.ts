export interface GetPicturesAPIResponse {
  success: boolean;
  data?: GetPicturesAPIResponseData;
  error?: string;
}
  success: boolean;
  data?: Data;
  error?: string;
}

export interface GetPicturesAPIResponseData {
  page: number;
  limit: number;
  total: number;
  hasNext: boolean;
  results: Result[];
}

export interface Result {
  id: string;
  url: string;
  title: string;
  description: string;
  creationDate: Date;
}
