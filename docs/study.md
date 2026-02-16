# express

- Express는 Node.js 환경에서 웹 애플리케이션이나 API 서버를 쉽고 빠르게 구축할 수 있도록 도와주는 웹 프레임워크입니다. Node.js의 기본 내장 모듈인 http만 사용하여 서버를 만들 수도 있지만, 코드가 복잡해지고 관리하기 어려워지는 단점이 있습니다. Express는 이를 보완하여 라우팅, 미들웨어 처리, 요청/응답 제어 등을 훨씬 간결하게 작성할 수 있게 해줍니다.

```ts
import express, { Request, Response } from 'express';
import cors from 'cors';

// express 함수를 호출하여 애플리케이션 객체(app)를 생성합니다. 이 객체가 서버의 본체가 됩니다.
const app = express();
const PORT = 4000;

// 미들웨어(Middleware) 설정
// 요청이 들어오고 응답이 나가기 전, 중간에서 특정 작업을 처리하는 함수들을 쉽게 적용할 수 있습니다.
// CORS 설정: 클라이언트(3000번 포트 등)가 서버 자원을 요청할 수 있게 허용

// cors(): 다른 도메인(예: 프론트엔드 3000번 포트)에서 서버 자원을 요청할 수 있도록 허용합니다.
app.use(cors());

// express.json(): 클라이언트가 보낸 JSON 데이터를 서버에서 쉽게 사용할 수 있도록 파싱해줍니다.
app.use(express.json());

// 데이터 타입 정의 (인터페이스)
interface Quote {
  id: number;
  text: string;
  author: string;
}

// 가상의 데이터베이스
const quotes: Quote[] = [
  { id: 1, text: "배움에는 왕도가 없다.", author: "유클리드" },
  { id: 2, text: "코딩은 시와 같다.", author: "워드프레스 창시자" },
  { id: 3, text: "시작이 반이다.", author: "아리스토텔레스" },
];

// 라우팅(Routing) 정의
// API 엔드포인트: 랜덤 명언 가져오기
// 특정 URL('/api/quote')과 HTTP 메서드(GET)로 요청이 왔을 때, 어떤 동작을 할지 정의합니다. 
// Express를 사용하면 이러한 라우팅 코드를 매우 직관적으로 작성할 수 있습니다.
app.get('/api/quote', (req: Request, res: Response) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  
  console.log(`[Server] 명언 전송됨: ID ${randomQuote.id}`);
  
  // Node.js 기본 모듈에서는 헤더 설정, 데이터 문자열 변환 등을 수동으로 해야 하지만, 
  // Express의 res.json()을 사용하면 객체를 자동으로 JSON 형식으로 변환하고 적절한 헤더와 함께 클라이언트로 보내줍니다.
  res.json(randomQuote);
});

// 서버 시작
// 지정된 포트(4000번)에서 서버를 대기 상태로 만들고 요청을 받을 준비를 합니다.
app.listen(PORT, () => {
  console.log(`✅ 서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});
```




Express에서 next() 함수는 현재 미들웨어의 실행을 마치고 제어권을 다음 미들웨어로 넘기는 역할을 합니다. Express 애플리케이션은 일련의 미들웨어 함수 호출로 구성되는데, next는 이 연결 고리 역할을 합니다.

next()의 역할은 크게 두 가지 상황으로 나뉩니다.

1. 다음 미들웨어로 이동 (next() 호출)
인자 없이 next()를 호출하면, 스택에 있는 다음 미들웨어 함수에게 제어를 넘깁니다.
만약 현재 미들웨어에서 응답(res.send, res.json 등)을 보내지 않고 next()도 호출하지 않으면, 요청은 다음 단계로 넘어가지 못하고 계속 대기 상태(hanging)에 빠지게 됩니다.

2. 에러 처리 (next(error) 호출)
next() 함수에 인자(주로 에러 객체)를 전달하면, Express는 이를 에러가 발생한 상황으로 인식합니다.
이 경우, 이후에 등록된 일반적인 미들웨어들은 모두 건너뛰고, 에러 핸들링 미들웨어(인자가 4개인 미들웨어: (err, req, res, next))를 찾아 즉시 실행합니다.

```ts
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { type Quote, type QuoteInput } from '@shared';
import { quotes } from './quotes';

// 커스텀 에러 클래스 정의
class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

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
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ message: '서버 내부 오류가 발생했습니다.' });
});



```


