'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Netbar from '@/features/input/components/Netbar';
import News from '@/features/input/components/News';
import type {
  ApiRequestParams,
  ApiRequestType,
  NewsArticle,
} from '@/features/input/types';
import {
  fetchTodayNews,
  fetchArticlesByNameAndDate,
  fetchArticlesByLanguageAndDate,
  searchByKeyword,
  fetchArticleById,
  deleteArticlesByIds,
  executeQuery,
} from '@/lib/service/newsApi';

const Sidebar = dynamic(() => import('@/features/input/components/Sidebar'), {
  ssr: false,
});

export default function InputPage() {
  const [newsData, setNewsData] = useState<NewsArticle[]>([]);
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(false);

  const loadTodayNews = async (): Promise<void> => {
    setLoading(true);
    try {
      const data = await fetchTodayNews();
      setNewsData(data);
    } catch (error) {
      console.error("Error fetching today's news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodayNews();
  }, []);

  const handleApiRequest = async (
    type: ApiRequestType,
    params: ApiRequestParams,
  ): Promise<void> => {
    setLoading(true);
    let data: NewsArticle[] = [];

    try {
      switch (type) {
        case 'today':
          data = await fetchTodayNews();
          break;
        case 'nameAndDate':
          if (!params.name || !params.startDate || !params.endDate) break;
          data = await fetchArticlesByNameAndDate(
            params.name,
            params.startDate,
            params.endDate,
          );
          break;
        case 'languageAndDate':
          if (!params.language || !params.startDate || !params.endDate) break;
          data = await fetchArticlesByLanguageAndDate(
            params.language,
            params.startDate,
            params.endDate,
          );
          break;
        case 'keyword':
          if (!params.keyword) break;
          data = await searchByKeyword(params.keyword);
          break;
        case 'id':
          if (!params.id) break;
          {
            const article = await fetchArticleById(params.id);
            data = article ? [article] : [];
          }
          break;
        case 'deleteArticles':
          if (!params.ids?.length) break;
          await deleteArticlesByIds(params.ids);
          alert(`선택한 기사들이 삭제되었습니다.`);
          data = await fetchTodayNews();
          break;
        case 'executeQuery':
          if (!params.query) break;
          data = await executeQuery(params.query);
          break;
        default:
          data = [];
      }
      setNewsData(data);
    } catch (error) {
      console.error(`Error processing ${type} request:`, error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = (): void => {
    setSelectedNews(null);
  };

  return (
    <div className='flex flex-col h-screen'>
      <div className='fixed top-0 left-(--app-nav-width) right-0 z-10 bg-slate-100'>
        <Netbar onApiRequest={handleApiRequest} />
      </div>
      <div className='flex flex-1 pt-32'>
        <div className='fixed left-(--app-nav-width) top-32 z-40 h-[calc(100vh-8rem)] w-16'>
          <Sidebar newsCount={newsData.length} />
        </div>
        <div className='ml-16 flex-1 h-full'>
          {loading && <p className='text-center'>로딩 중...</p>}
          <News
            newsData={newsData}
            onSelectNews={setSelectedNews}
            selectedNews={selectedNews}
            onBack={handleBack}
          />
        </div>
      </div>
    </div>
  );
}
