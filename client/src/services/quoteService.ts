import { type Quote, type QuoteInput } from '@shared';

const API_URL = 'http://localhost:4000/api/quote';

export const fetchQuoteFromApi = async (): Promise<Quote> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch quote');
  }
  return response.json();
};

export const postQuoteToApi = async (newQuote: QuoteInput): Promise<void> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newQuote),
  });
  if (!response.ok) {
    throw new Error('Failed to create quote');
  }
};