import CryptoJS from 'crypto-js';

export const generateAuthSignature = (method: any, path: any, expires: any, data: any = '') => {
    const message = method + path + expires + data;
    return CryptoJS.HmacSHA256(message, "").toString();
}