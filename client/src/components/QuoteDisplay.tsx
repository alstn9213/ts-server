import { type Quote } from '@shared';

interface QuoteDisplayProps {
  quote: Quote | null;
}

export function QuoteDisplay({ quote }: QuoteDisplayProps) {
  return (
    <div style={{ margin: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
      {quote ? (
        <>
          <h2>"{quote.text}"</h2>
          <p>- {quote.author} -</p>
        </>
      ) : (
        <p>버튼을 눌러 명언을 확인해보세요!</p>
      )}
    </div>
  );
}