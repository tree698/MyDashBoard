'use client';

import type { ChangeEvent, Dispatch, KeyboardEvent, SetStateAction } from 'react';
import { useState } from 'react';
import type { ApiRequestType, OnApiRequest } from '@/features/input/types';

interface NetbarProps {
  onApiRequest: OnApiRequest;
}

export default function Netbar({ onApiRequest }: NetbarProps) {
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [language, setLanguage] = useState('');
  const [keyword, setKeyword] = useState('');
  const [id, setId] = useState('');
  const [ids, setIds] = useState('');
  const [sqlQuery, setSqlQuery] = useState('');

  const handleApiCall = (type: ApiRequestType): void => {
    const params = { name, startDate, endDate, language, keyword, id };
    onApiRequest(type, params);
  };

  const handleSqlQuery = (): void => {
    onApiRequest('executeQuery', { query: sqlQuery });
  };

  const handleDeleteArticles = (): void => {
    if (!window.confirm('정말로 이 기사들을 삭제하시겠습니까?')) {
      return;
    }
    const idArray = ids.split(',').map((id) => id.trim());
    onApiRequest('deleteArticles', { ids: idArray });
  };

  const handleKeyPress = (
    event: KeyboardEvent<HTMLInputElement>,
    type: ApiRequestType
  ): void => {
    if (event.key === 'Enter') {
      if (type === 'deleteArticles') {
        handleDeleteArticles();
      } else {
        handleApiCall(type);
      }
    }
  };

  const handleClear = (setter: Dispatch<SetStateAction<string>>): void => {
    setter('');
  };

  const renderInput = (
    value: string,
    setter: Dispatch<SetStateAction<string>>,
    placeholder: string,
    type: 'text' | 'date' = 'text',
    onKeyUp?: (event: KeyboardEvent<HTMLInputElement>) => void
  ) => (
    <div className='relative w-44'>
      <input
        className='border border-gray-300 bg-slate-100 px-4 py-2 rounded w-full outline-none pr-8'
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          setter(event.target.value)
        }
        onKeyUp={onKeyUp}
      />
      {value && (
        <button
          className='absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700'
          onClick={() => handleClear(setter)}
        >
          &#x2715;
        </button>
      )}
    </div>
  );

  return (
    <div className='w-full flex flex-col items-center my-3'>
      <div className='w-full flex justify-center mb-4 gap-2'>
        <button
          className='border border-gray-300 px-4 py-2 rounded bg-emerald-200 w-40 hover:bg-slate-200 transition-all duration-300 ease-in-out hover:scale-105'
          onClick={() => handleApiCall('today')}
        >
          오늘 뉴스
        </button>
        <button
          className='border border-gray-300 px-4 py-2 rounded bg-red-200 w-40 hover:bg-slate-200 transition-all duration-300 ease-in-out hover:scale-105'
          onClick={handleDeleteArticles}
        >
          기사 삭제
        </button>
        <button
          className='border border-gray-300 px-4 py-2 rounded w-40 hover:bg-slate-200 transition-all duration-300 ease-in-out hover:scale-105'
          onClick={() => handleApiCall('id')}
        >
          ID로 기사 검색
        </button>
        <button
          className='border border-gray-300 px-4 py-2 rounded w-40 hover:bg-slate-200 transition-all duration-300 ease-in-out hover:scale-105'
          onClick={() => handleApiCall('keyword')}
        >
          제목 검색
        </button>
        <button
          className='border border-gray-300 px-4 py-2 rounded w-40 hover:bg-slate-200 transition-all duration-300 ease-in-out hover:scale-105'
          onClick={() => handleApiCall('nameAndDate')}
        >
          이름 및 날짜로 검색
        </button>
        <button
          className='border border-gray-300 px-4 py-2 rounded w-40 hover:bg-slate-200 transition-all duration-300 ease-in-out hover:scale-105'
          onClick={() => handleApiCall('languageAndDate')}
        >
          언어 및 날짜로 검색
        </button>
        <button
          className='border border-gray-300 px-4 py-2 rounded w-40 hover:bg-slate-200 transition-all duration-300 ease-in-out hover:scale-105'
          onClick={handleSqlQuery}
        >
          SQL 검색
        </button>
      </div>
      <div className='w-full flex justify-center gap-1'>
        {renderInput(startDate, setStartDate, '시작 날짜', 'date', (e) =>
          handleKeyPress(e, 'nameAndDate'),
        )}
        {renderInput(endDate, setEndDate, '끝 날짜', 'date', (e) =>
          handleKeyPress(e, 'nameAndDate'),
        )}
        {renderInput(ids, setIds, 'ID 삭제 (쉼표 구분)', 'text', (e) =>
          handleKeyPress(e, 'deleteArticles'),
        )}
        {renderInput(id, setId, 'ID 검색..', 'text', (e) =>
          handleKeyPress(e, 'id'),
        )}
        {renderInput(keyword, setKeyword, '제목 검색어 입력..', 'text', (e) =>
          handleKeyPress(e, 'keyword'),
        )}
        {renderInput(name, setName, '이름 입력..', 'text', (e) =>
          handleKeyPress(e, 'nameAndDate'),
        )}
        {renderInput(language, setLanguage, '언어 입력..', 'text', (e) =>
          handleKeyPress(e, 'languageAndDate'),
        )}
        {renderInput(sqlQuery, setSqlQuery, 'SQL 쿼리 입력..', 'text', (e) =>
          handleKeyPress(e, 'executeQuery'),
        )}
      </div>
    </div>
  );
}
