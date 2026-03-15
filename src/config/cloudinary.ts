import { v2 as cloudinary } from 'cloudinary';
import { BadRequestError, getVariable } from '../utils';

// Configure Cloudinary once at the top level
cloudinary.config({
  cloud_name: getVariable('CLOUDINARY_CLOUD_NAME'),
  api_key: getVariable('CLOUDINARY_API_KEY'),
  api_secret: getVariable('CLOUDINARY_API_SECRET'),
});

/**
 * Function to upload an image to Cloudinary
 * @param filePath
 * @param folder
 * @param customName
 * @returns
 */
export const cloudinaryUpload = async (filePath: string, folder: string, customName?: string) => {
  try {
    const uploadResult = await cloudinary.uploader.upload(filePath, {
      folder,
      public_id: customName,
      use_filename: !customName,
      unique_filename: !customName,
      overwrite: false,
    });

    return uploadResult.secure_url;
  } catch (error) {
    console.error('Cloudinary Upload Error:', error);
    if (error instanceof Error) {
      throw new BadRequestError(`Image upload failed: ${error.message}`);
    } else {
      throw new Error(`Image upload failed: ${'message' in error ? error.message : ''}`);
    }
  }
};

/**
 * Function to delete an image from Cloudinary
 * @param publicId
 * @returns
 */
export const cloudinaryDelete = async (publicId: string) => {
  try {
    console.log('Deleting image with public ID:', publicId);
    const deleteResult = await cloudinary.uploader.destroy(publicId);
    return deleteResult;
  } catch (error) {
    console.error('Cloudinary Delete Error:', error);
    if (error instanceof Error) {
      throw new BadRequestError(`Image delete failed: ${error.message}`);
    } else {
      throw new Error(`Image delete failed: ${'message' in error ? error.message : ''}`);
    }
  }
};

/**
 * Function to extract the public ID from a Cloudinary URL
 * @param url
 * @returns
 */
export const extractPublicId = (url: string): string => {
  try {
    console.log('Extracting public ID from URL:', url);

    const parts = url.split('/upload/');
    if (parts.length < 2) return '';

    const pathWithVersion = parts[1];
    const pathParts = pathWithVersion.split('/');

    // Remove the version part (e.g., "v1747618099")
    pathParts.shift();

    // Reconstruct the rest and remove the file extension
    const fullPath = pathParts.join('/');
    const publicId = fullPath.replace(/\.[^/.]+$/, '');

    return decodeURIComponent(publicId);
  } catch (err) {
    return '';
  }
};

/**
 * Sanitize a string for use in a Cloudinary public ID
 * @param name The original string
 * @returns The sanitized string
 */
export const sanitizeName = (name: string) => {
  return name
    .replace(/[^a-zA-Z0-9-_]/g, '_')
    .replace(/_+/g, '_')
    .toLowerCase()
    .slice(0, 120);
};