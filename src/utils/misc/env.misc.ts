import dotenv from 'dotenv';

dotenv.config();

export const currentEnvironment = process.env.NODE_ENV ?? 'development';
export const isProduction = process.env.NODE_ENV === 'production';
export const isDevelopment = process.env.NODE_ENV === 'development';
export const isTest = process.env.NODE_ENV === 'test';

export const getVariable = (key: string): string => {
  const value = process.env[key];

  if (!value) {
    console.error(`Environment variable ${key} is missing`);
    throw new Error(`Environment variable ${key} is required`);
  }

  return value;
};

export const getApiUrl = () => (isProduction ? getVariable('API_URL_PROD') : getVariable('API_URL_DEV'));