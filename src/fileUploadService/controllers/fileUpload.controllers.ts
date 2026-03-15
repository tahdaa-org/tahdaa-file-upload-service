import { Request, Response, NextFunction } from 'express';
import { cloudinaryUpload, cloudinaryDelete, extractPublicId } from '../../config/cloudinary';
import { BadRequestError } from '../../utils';
import { uploadFileQuerySchema, deleteFileSchema } from '../validation/fileUpload.validations';
import { FileUploadResponse, MultipleFileUploadResponse } from '../types/fileUpload.types';
import fs from 'fs';

/**
 * Upload a single file
 */
export const uploadFile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { folder } = uploadFileQuerySchema.parse(req.query);
    
    if (!req.file) {
      throw new BadRequestError('No file provided');
    }

    const url = await cloudinaryUpload(req.file.path, folder);
    
    // Clean up temporary file
    fs.unlinkSync(req.file.path);

    res.status(200).json(url);
  } catch (error) {
    next(error);
  }
};

/**
 * Upload multiple files
 */
export const uploadMultipleFiles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { folder } = uploadFileQuerySchema.parse(req.query);
    
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      throw new BadRequestError('No files provided');
    }

    const uploadPromises = req.files.map(async (file) => {
      const url = await cloudinaryUpload(file.path, folder);
      // Clean up temporary file
      fs.unlinkSync(file.path);
      return { fieldName: file.fieldname, url };
    });

    const uploadResults = await Promise.all(uploadPromises);
    
    const response: MultipleFileUploadResponse = {};
    uploadResults.forEach(result => {
      response[result.fieldName] = result.url;
    });

    console.log('Returning upload result:', response);
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a file
 */
export const deleteFile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { url } = deleteFileSchema.parse(req.query);
    
    const publicId = extractPublicId(url);
    if (!publicId) {
      throw new BadRequestError('Invalid Cloudinary URL');
    }

    await cloudinaryDelete(publicId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};