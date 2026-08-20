import crypto from "crypto";

// Fallback 32-byte key if process.env.ENCRYPTION_KEY is missing
const DEFAULT_KEY_HEX = "7f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e";

function getMasterKey() {
  const envKey = process.env.ENCRYPTION_KEY;
  if (envKey && envKey.length === 64) {
    return Buffer.from(envKey, "hex");
  }
  return Buffer.from(DEFAULT_KEY_HEX, "hex");
}

/**
 * Encrypts plain text string using AES-256-GCM
 * Returns string format: "iv_hex:auth_tag_hex:encrypted_hex"
 */
export function encrypt(text) {
  if (!text || text.startsWith("enc_v1:") || text === "••••••••") {
    return text; // Already encrypted or masked
  }
  try {
    const key = getMasterKey();
    const iv = crypto.randomBytes(12); // 96-bit IV for GCM
    const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);

    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");

    const authTag = cipher.getAuthTag().toString("hex");
    return `enc_v1:${iv.toString("hex")}:${authTag}:${encrypted}`;
  } catch (err) {
    console.error("Encryption error:", err);
    return text;
  }
}

/**
 * Decrypts string encrypted with AES-256-GCM
 */
export function decrypt(encryptedText) {
  if (!encryptedText || !encryptedText.startsWith("enc_v1:")) {
    return encryptedText; // Plain text or unencrypted
  }
  try {
    const parts = encryptedText.split(":");
    if (parts.length !== 4) return encryptedText;

    const iv = Buffer.from(parts[1], "hex");
    const authTag = Buffer.from(parts[2], "hex");
    const encryptedData = parts[3];

    const key = getMasterKey();
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(authTag);

    let decrypted = decipher.update(encryptedData, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch (err) {
    console.error("Decryption error:", err);
    return "••••••••";
  }
}

/**
 * Masks sensitive secret keys for safe frontend rendering
 */
export function maskSecret(secret) {
  if (!secret) return "";
  if (secret.length <= 6) return "••••••••";
  return secret.slice(0, 4) + "••••••••" + secret.slice(-4);
}
