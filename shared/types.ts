export interface Quote {
  id: number;
  text: string;
  author: string;
}

// Omit 유틸리티 타입을 사용하여 id를 제외한 입력용 타입을 정의
export type QuoteInput = Omit<Quote, 'id'>;