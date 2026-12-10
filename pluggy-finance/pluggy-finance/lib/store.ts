import "server-only";
import { Redis } from "@upstash/redis";

// A integração Upstash da Vercel cria KV_REST_API_URL/TOKEN; o Upstash direto usa UPSTASH_REDIS_REST_URL/TOKEN.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const storeEnabled = Boolean(url && token);
const redis = storeEnabled ? new Redis({ url: url!, token: token! }) : null;
const KEY = "pf:settings:v1";

export async function readSettings(): Promise<unknown | null> {
  if (!redis) return null;
  return (await redis.get(KEY)) ?? null;
}

export async function writeSettings(value: unknown) {
  if (!redis) throw new Error("Banco de dados não configurado");
  await redis.set(KEY, value);
}
