import { ApiError } from '@shared';
import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: Error, req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ApiError) {
    console.log(`[ApiError] ${req.method} ${req.url} - ${err.statusCode}: ${err.message}`);
    res.status(err.statusCode).json({ message: err.message });
    return;
  }
  console.error(`[InternalError] ${req.method} ${req.url}`, err);
  res.status(500).json({ message: '서버 내부 오류가 발생했습니다.' });
};
