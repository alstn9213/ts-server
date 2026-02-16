import { useState } from 'react';
import './App.css';
import { type Quote, type QuoteInput } from '@shared';
import { fetchQuoteFromApi, postQuoteToApi } from './services/quoteService';
import { QuoteDisplay } from './components/QuoteDisplay';
import { QuoteForm } from './components/QuoteForm';

function App() {
  const [quote, setQuote] = useState<Quote | null>(null);

  const handleFetchQuote = async () => {
    try {
      const data = await fetchQuoteFromApi();
      setQuote(data);
    } catch (error) {
      console.error("데이터를 가져오는 데 실패했습니다:", error);
      alert("서버가 켜져 있는지 확인해주세요!");
    }
  };

  const handleAddQuote = async (newQuote: QuoteInput) => {
    await postQuoteToApi(newQuote);
    alert('명언이 추가되었습니다!');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>오늘의 명언 서비스 💡</h1>
      
      <QuoteDisplay quote={quote} />

      <button onClick={handleFetchQuote} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
        새로운 명언 보기
      </button>

      <hr style={{ margin: '40px 0' }} />

      <QuoteForm onAddQuote={handleAddQuote} />
    </div>
  );
}

export default App;