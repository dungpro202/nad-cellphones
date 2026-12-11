export const api = process.env.REACT_APP_API_URL || 'https://mobile-device-api-hjfr.onrender.com/api';

export const urlpublic='http://localhost:2001/public'

export const generatePublicUrl =(filename) => {
    return `http://localhost:2001/public/${filename}`;
}
