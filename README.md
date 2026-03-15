# Tahdaa File Upload Service

Standalone Node.js/Express service for handling file uploads to Cloudinary.

## Features

- Single file upload (`POST /api/files/upload`)
- Multiple file upload (`POST /api/files/upload-multiple`)
- File deletion (`DELETE /api/files`)
- Health check endpoint (`GET /health`)
- 25MB file size limit
- CORS enabled for Tahdaa frontend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

3. Run in development:
```bash
npm run dev
```

4. Build and run in production:
```bash
npm run build
npm start
```

## API Endpoints

### Upload Single File
```
POST /api/files/upload
Content-Type: multipart/form-data

Body:
- file: File to upload
- folder: Cloudinary folder name

Response: { "url": "https://cloudinary-url" }
```

### Upload Multiple Files
```
POST /api/files/upload-multiple
Content-Type: multipart/form-data

Body:
- files: Multiple files with field names
- folder: Cloudinary folder name

Response: { "fieldName1": "url1", "fieldName2": "url2" }
```

### Delete File
```
DELETE /api/files?url=cloudinary-url

Response: 204 No Content
```

## Deployment

Deploy to Render.com for free HTTPS endpoint.