import { Router } from 'express';
import { uploadFile, uploadMultipleFiles, deleteFile } from '../controllers/fileUpload.controllers';
import { upload } from '../middlewares/fileUpload.middleware';

const router = Router();

// Upload single file
router.post('/upload', upload.single('file'), uploadFile);

// Upload multiple files
router.post('/upload-multiple', upload.any(), uploadMultipleFiles);

// Delete file
router.delete('/', deleteFile);

export { router as fileUploadRouter };