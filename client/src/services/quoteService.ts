import { type Quote, type QuoteInput, ApiError } from '@shared';

const API_URL = 'http://localhost:4000/api/quote';

export const fetchQuoteFromApi = async (): Promise<Quote> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(response.status, errorData.message || 'Failed to fetch quote');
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
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(response.status, errorData.message || 'Failed to create quote');
  }
};