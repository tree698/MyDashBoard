import type { NewsArticle } from '@/features/input/types';
import ShowNews from './ShowNews';
import DetailedNews from './DetailedNews';

interface NewsProps {
  newsData: NewsArticle[];
  onSelectNews: (article: NewsArticle) => void;
  selectedNews: NewsArticle | null;
  onBack: () => void;
}

export default function News({
  newsData,
  onSelectNews,
  selectedNews,
  onBack,
}: NewsProps) {
  return (
    <div className='flex h-full relative'>
      <div className={`${selectedNews ? 'w-1/2' : 'w-full'}  h-full`}>
        <ShowNews newsData={newsData} onSelectNews={onSelectNews} />
      </div>
      {selectedNews && (
        <div className='w-1/2 h-full'>
          <div className='sticky top-32'>
            <DetailedNews news={selectedNews} onBack={onBack} />
          </div>
        </div>
      )}
    </div>
  );
}
