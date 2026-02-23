import CryptoJS from "crypto-js"

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "fallback-encryption-key"

export function encryptApiKey(key: string): string {
  return CryptoJS.AES.encrypt(key, ENCRYPTION_KEY).toString()
}

export function decryptApiKey(encryptedKey: string): string {
  const bytes = CryptoJS.AES.decrypt(encryptedKey, ENCRYPTION_KEY)
  return bytes.toString(CryptoJS.enc.Utf8)
}
