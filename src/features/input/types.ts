export interface NewsArticle {
  id: string;
  title: string;
  name: string;
  date: string;
}

export interface NewsArticleDetails {
  summary: string;
  keyword: string;
  classification: string;
  background: string;
  memo: string;
}

export type ApiRequestType =
  | 'today'
  | 'nameAndDate'
  | 'languageAndDate'
  | 'keyword'
  | 'id'
  | 'deleteArticles'
  | 'executeQuery';

export interface ApiRequestParams {
  name?: string;
  startDate?: string;
  endDate?: string;
  language?: string;
  keyword?: string;
  id?: string;
  ids?: string[];
  query?: string;
}

export type OnApiRequest = (
  type: ApiRequestType,
  params: ApiRequestParams
) => void;
