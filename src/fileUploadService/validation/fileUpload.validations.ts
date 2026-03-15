import { z } from 'zod';

export const uploadFileSchema = z.object({
  folder: z.string().min(1, 'Folder is required'),
});

export const uploadFileQuerySchema = z.object({
  folder: z.string().min(1, 'Folder is required'),
});

export const deleteFileSchema = z.object({
  url: z.string().url('Valid URL is required'),
});