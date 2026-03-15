export interface FileUploadResponse {
  url: string;
}

export interface MultipleFileUploadResponse {
  [fieldName: string]: string;
}

export interface DeleteFileRequest {
  url: string;
}