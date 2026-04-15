import type { NewsArticle, NewsArticleDetails } from '@/features/input/types';
import { deleteRequest, getRequest, postRequest, putRequest } from './newsHttp';

export async function fetchTodayNews(): Promise<NewsArticle[]> {
  return getRequest<NewsArticle[]>('/today');
}

export async function searchByKeyword(keyword: string): Promise<NewsArticle[]> {
  return getRequest<NewsArticle[]>(`/search?keyword=${encodeURIComponent(keyword)}`);
}

export async function fetchArticleById(id: string): Promise<NewsArticle | null> {
  return getRequest<NewsArticle | null>(`/${encodeURIComponent(id)}`);
}

export async function fetchArticlesByNameAndDate(
  name: string,
  startDate: string,
  endDate: string
): Promise<NewsArticle[]> {
  return getRequest<NewsArticle[]>(
    `/searchByNameAndDate?name=${encodeURIComponent(name)}&startDate=${encodeURIComponent(
      startDate
    )}&endDate=${encodeURIComponent(endDate)}`
  );
}

export async function fetchArticlesByLanguageAndDate(
  language: string,
  startDate: string,
  endDate: string
): Promise<NewsArticle[]> {
  return getRequest<NewsArticle[]>(
    `/searchByLanguageAndDate?language=${encodeURIComponent(
      language
    )}&startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`
  );
}

export async function updateArticleSummary(
  id: string,
  summary: string
): Promise<void> {
  return putRequest<void, { summary: string }>(`/summary/${encodeURIComponent(id)}`, {
    summary,
  });
}

export async function updateArticleMemo(id: string, memo: string): Promise<void> {
  return putRequest<void, { memo: string }>(`/memo/${encodeURIComponent(id)}`, {
    memo,
  });
}

export async function updateArticleBackground(
  id: string,
  background: string
): Promise<void> {
  return putRequest<void, { background: string }>(
    `/background/${encodeURIComponent(id)}`,
    { background }
  );
}

export async function updateArticleClassification(
  id: string,
  classification: string
): Promise<void> {
  return putRequest<void, { classification: string }>(
    `/classification/${encodeURIComponent(id)}`,
    { classification }
  );
}

export async function updateArticleKeyword(
  id: string,
  keyword: string
): Promise<void> {
  return putRequest<void, { keyword: string }>(`/keyword/${encodeURIComponent(id)}`, {
    keyword,
  });
}

export async function deleteArticlesByIds(ids: string[]): Promise<void> {
  return deleteRequest<void, { ids: string[] }>('/deleteArticles', { ids });
}

export async function fetchArticleDetailsById(
  id: string
): Promise<Partial<NewsArticleDetails>> {
  return getRequest<Partial<NewsArticleDetails>>(
    `/articleDetails/${encodeURIComponent(id)}`
  );
}

export async function executeQuery(query: string): Promise<NewsArticle[]> {
  return postRequest<NewsArticle[], { query: string }>('/executeQuery', { query });
}
