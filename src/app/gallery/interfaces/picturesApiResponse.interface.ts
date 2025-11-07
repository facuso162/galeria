export interface PicturesAPIResponse {
  success: boolean;
  data?: Data;
  error?: string;
}

export interface Data {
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
