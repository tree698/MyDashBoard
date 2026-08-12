'use client';

import { useEffect, useState } from 'react';
import type { NewsArticle, NewsArticleDetails } from '@/features/input/types';
import {
  fetchArticleDetailsById,
  updateArticleBackground,
  updateArticleClassification,
  updateArticleKeyword,
  updateArticleMemo,
  updateArticleSummary,
} from '@/lib/service/newsApi';

interface DetailedNewsProps {
  news: NewsArticle;
  onBack: () => void;
}

type DetailField = keyof NewsArticleDetails;

const CLASSIFICATION_OPTIONS = [
  '정치·행정·사법',
  '경제·금융·증시',
  '부동산·주택·세제',
  '산업·기업·반도체·AI',
  '교육·노동·복지·사회',
  '국제·외교·안보·국방',
  '기후·환경·에너지',
  '문화·생활·기타',
] as const;

export default function DetailedNews({ news, onBack }: DetailedNewsProps) {
  const [details, setDetails] = useState<NewsArticleDetails>({
    summary: '',
    keyword: '',
    classification: '',
    background: '',
    memo: '',
  });

  useEffect(() => {
    if (news && news.id) {
      fetchArticleDetailsById(news.id)
        .then((data) => {
          setDetails({
            summary: data.summary || '',
            keyword: data.keyword || '',
            classification: data.classification || '',
            background: data.background || '',
            memo: data.memo || '',
          });
        })
        .catch((error) => {
          console.error('Error fetching article details:', error);
        });
    }
  }, [news]);

  const handleInputChange = (field: DetailField, value: string): void => {
    setDetails((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdate = async (type: DetailField): Promise<void> => {
    try {
      switch (type) {
        case 'summary':
          await updateArticleSummary(news.id, details.summary);
          break;
        case 'keyword':
          await updateArticleKeyword(news.id, details.keyword);
          break;
        case 'memo':
          await updateArticleMemo(news.id, details.memo);
          break;
        case 'background':
          await updateArticleBackground(news.id, details.background);
          break;
        default:
          break;
      }
      alert('업데이트 완료');
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  const handleClassificationChange = async (classification: string): Promise<void> => {
    const previousClassification = details.classification;
    handleInputChange('classification', classification);

    try {
      await updateArticleClassification(news.id, classification);
      alert('업데이트 완료');
    } catch (error) {
      handleInputChange('classification', previousClassification);
      console.error('Update failed:', error);
    }
  };

  return (
    <div className='py-4 p-4 w-full'>
      <button
        onClick={onBack}
        className='mb-4 text-blue-500 hover:text-blue-700'
      >
        &larr; 돌아가기
      </button>
      <h3 className='text-lg font-bold mb-2 truncate overflow-hidden whitespace-nowrap'>
        {news.title}
      </h3>

      <div className='mb-3'>
        <div className='flex items-center'>
          <label className='text-red-400 font-bold mr-2'>✓ 한글 제목:</label>
          <button
            onClick={() => handleUpdate('summary')}
            className='bg-slate-100 text-sm px-2 py-1 rounded hover:scale-105 hover:bg-red-200 transition-all duration-300 ease-in-out'
          >
            수정
          </button>
        </div>
        <textarea
          className='border p-2 w-full rounded outline-none mt-1'
          value={details.summary}
          onChange={(e) => handleInputChange('summary', e.target.value)}
          rows={2}
        />
      </div>

      <div className='mb-3'>
        <div className='flex items-center'>
          <label className='text-red-400 font-bold mr-2'>✓ 키워드:</label>
          <button
            onClick={() => handleUpdate('keyword')}
            className='bg-slate-100 text-sm px-2 py-1 rounded hover:scale-105 hover:bg-red-200 transition-all duration-300 ease-in-out'
          >
            수정
          </button>
        </div>
        <input
          className='border p-2 w-full rounded outline-none mt-1'
          type='text'
          value={details.keyword}
          onChange={(e) => handleInputChange('keyword', e.target.value)}
        />
      </div>

      <div className='mb-3'>
        <label
          htmlFor='news-classification'
          className='block text-red-400 font-bold'
        >
          ✓ 분류:
        </label>
        <select
          id='news-classification'
          className='border p-2 w-full rounded outline-none mt-1'
          value={details.classification}
          onChange={(e) => void handleClassificationChange(e.target.value)}
        >
          <option value=''></option>
          {CLASSIFICATION_OPTIONS.map((classification) => (
            <option key={classification} value={classification}>
              {classification}
            </option>
          ))}
        </select>
      </div>

      <div className='mb-3'>
        <div className='flex items-center'>
          <label className='text-red-400 font-bold mr-2'>✓ 배경:</label>
          <button
            onClick={() => handleUpdate('background')}
            className='bg-slate-100 text-sm px-2 py-1 rounded hover:scale-105 hover:bg-red-200 transition-all duration-300 ease-in-out'
          >
            수정
          </button>
        </div>
        <textarea
          className='border p-2 w-full rounded outline-none mt-1'
          value={details.background}
          onChange={(e) => handleInputChange('background', e.target.value)}
          rows={14}
        />
      </div>

      {/* <div className='mb-3'>
        <div className='flex items-center'>
          <label className='text-red-400 font-bold mr-2'>✓ 메모:</label>
          <button
            onClick={() => handleUpdate('memo')}
            className='bg-slate-100 text-sm px-2 py-1 rounded hover:scale-105 hover:bg-red-200 transition-all duration-300 ease-in-out'
          >
            수정
          </button>
        </div>
        <input
          className='border p-2 w-full rounded outline-none mt-1'
          type='text'
          value={details.memo}
          onChange={(e) => handleInputChange('memo', e.target.value)}
        />
      </div> */}
    </div>
  );
}
