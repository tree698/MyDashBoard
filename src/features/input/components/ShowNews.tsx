'use client';

import { useEffect, useRef, useState } from 'react';
import type { NewsArticle } from '@/features/input/types';
import NewsBox from './NewsBox';
import { FaArrowUp } from 'react-icons/fa';

interface ShowNewsProps {
  newsData: NewsArticle[];
  onSelectNews: (article: NewsArticle) => void;
}

export default function ShowNews({ newsData, onSelectNews }: ShowNewsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const newsRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const formatDate = (dateString: string): string => {
    return dateString.split('T')[0]; // 'YYYY-MM-DD'만 추출
  };

  const handleSelectNews = (article: NewsArticle): void => {
    onSelectNews(article);
    setSelectedArticleId(article.id);
    const target = newsRefs.current[article.id];
    if (!target) return;
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const scrollToTop = (): void => {
    if (!containerRef.current || newsData.length === 0) return;
    const firstArticle = newsData[0];
    if (!firstArticle) return;
    const firstNewsId = firstArticle.id;
    newsRefs.current[firstNewsId]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const setNewsRef = (el: HTMLDivElement | null, id: string): void => {
    if (el) {
      newsRefs.current[id] = el;
    }
  };

  useEffect(() => {
    if (!containerRef.current || newsData.length === 0) return;
    const firstArticle = newsData[0];
    if (!firstArticle) return;
    const firstNewsId = firstArticle.id;
    newsRefs.current[firstNewsId]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, [newsData]);

  return (
    <div
      ref={containerRef}
      className='flex flex-col items-center gap-4 p-4 relative h-full overflow-y-auto'
    >
      {newsData.length === 0 ? (
        <p>해당 뉴스가 없습니다.</p>
      ) : (
        newsData.map((article) => (
          <div
            key={article.id}
            className='w-full max-w-3xl'
            ref={(el) => setNewsRef(el, article.id)}
          >
            <NewsBox
              article={article}
              onSelect={() => handleSelectNews(article)}
              formattedDate={formatDate(article.date)}
              isSelected={selectedArticleId === article.id}
            />
          </div>
        ))
      )}
      <button
        onClick={scrollToTop}
        className='fixed bottom-6 left-8 bg-green-700 hover:bg-green-400 text-white font-bold p-2 rounded-full transition-all duration-300 ease-in-out hover:scale-105'
      >
        <FaArrowUp />
      </button>
    </div>
  );
}
