import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { type Quote, type QuoteInput } from '@shared';
import { quotes } from './quotes';
import { ApiError } from './utils/ApiError';
import { errorHandler } from './middlewares/errorHandler';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// API 엔드포인트: 랜덤 명언 가져오기
app.get('/api/quote', (_req: Request, res: Response) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  
  console.log(`[Server] 명언 전송됨: ID ${randomQuote.id}`);
  res.json(randomQuote);
});

// API 엔드포인트: 명언 추가하기 
app.post('/api/quote', (req: Request<{}, {}, QuoteInput>, res: Response, next: NextFunction) => {
  const { text, author } = req.body;

  if (!text || !author) {
    return next(new ApiError(400, '내용과 작가를 모두 입력해주세요.'));
  }

  const newQuote: Quote = { id: quotes.length + 1, text, author };
  quotes.push(newQuote);
  
  console.log(`[Server] 새 명언 추가됨: ${text}`);
  res.status(201).json(newQuote);
});

// 에러 핸들링 미들웨어 (반드시 4개의 인자를 가져야 Express가 에러 핸들러로 인식함)
app.use(errorHandler);

// 서버 시작
app.listen(PORT, () => {
  console.log(`✅ 서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});