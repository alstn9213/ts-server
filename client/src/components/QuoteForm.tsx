import { type QuoteInput } from '@shared';
import type { SubmitEvent } from 'react';

interface QuoteFormProps {
  onAddQuote: (quote: QuoteInput) => Promise<void>;
}

export function QuoteForm({ onAddQuote }: QuoteFormProps) {
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newQuote: QuoteInput = {
      text: formData.get('text') as string,
      author: formData.get('author') as string,
    };

    if (!newQuote.text || !newQuote.author) {
      return alert('내용을 입력해주세요!');
    }

    try {
      await onAddQuote(newQuote);
      form.reset();
    } catch (error) {
      console.error("추가 실패:", error);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'left' }}>
      <h3>명언 직접 추가하기</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input name="text" placeholder="명언 내용" style={{ padding: '8px' }} />
        <input name="author" placeholder="작가 이름" style={{ padding: '8px' }} />
        <button type="submit" style={{ padding: '8px', cursor: 'pointer' }}>추가하기</button>
      </form>
    </div>
  );
}