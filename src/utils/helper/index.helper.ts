import * as CryptoJS from "crypto-js";
import { env } from "../Validation/zodValidation";

/**
 * Encrypts a given object or string using the VITE_REACT_APP_ENC_KEY environment variable.
 * @param {any} data - The data to be encrypted.
 * @returns {object} An object with a single property "data" containing the encrypted data as a string. If encryption fails, an empty string is returned.
 */
export const encryptText = (data: any) => {
  if (!data) return "";
  try {
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), env.VITE_REACT_APP_ENC_KEY).toString();
    return { data: encrypted };
  } catch (error) {
    return "";
  }
};

/**
 * Decrypts a given AES-encrypted string using the VITE_REACT_APP_ENC_KEY environment variable.
 *
 * @param {string} cipherText - The encrypted text to be decrypted.
 * @returns {any} The decrypted data parsed from JSON. Returns an empty string if decryption fails.
 */
export const decryptText = (cipherText: string): any => {
  if (!cipherText) return "";
  try {
    const decryptedText = CryptoJS.AES.decrypt(cipherText, env.VITE_REACT_APP_ENC_KEY).toString(CryptoJS.enc.Utf8);
    if (!decryptedText) throw new Error("Decryption failed. Invalid data or key.");
    return JSON.parse(decryptedText) as any;
  } catch (error) {
    return "";
  }
};
