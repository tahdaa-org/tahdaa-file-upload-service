import { Request, Response } from 'express';

export const healthCheck = (req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    message: 'Tahdaa File Upload Service is running',
    timestamp: new Date().toISOString(),
  });
};