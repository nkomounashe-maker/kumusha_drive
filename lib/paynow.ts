import fs from "fs";
import path from "path";
import sha512 from "js-sha512";

const INIT_WEB = "https://www.paynow.co.zw/interface/initiatetransaction";
const INIT_MOBILE = "https://www.paynow.co.zw/interface/remotetransaction";

export type PaynowInitResult = {
  success: boolean;
  redirectUrl?: string;
  pollUrl?: string;
  instructions?: string;
  error?: string;
  status?: string;
};

export function appUrl() {
  return (process.env.APP_URL || "http://localhost:3000").replace(/\/$/, "");
}

function readDotenv(name: string) {
  try {
    const text = fs.readFileSync(path.join(process.cwd(), ".env"), "utf8");
    const line = text.split(/\r?\n/).find((row) => row.startsWith(`${name}=`));
    if (!line) return "";
    return line.slice(name.length + 1).replace(/^["']|["']$/g, "").trim();
  } catch {
    return "";
  }
}

function credentialsOrEmpty() {
  const id = readDotenv("PAYNOW_INTEGRATION_ID") || process.env.PAYNOW_INTEGRATION_ID || "";
  const key = readDotenv("PAYNOW_INTEGRATION_KEY") || process.env.PAYNOW_INTEGRATION_KEY || "";
  return { id, key };
}

export function paynowConfigured() {
  const { id, key } = credentialsOrEmpty();
  return Boolean(id && key);
}

function credentials() {
  const { id, key } = credentialsOrEmpty();
  if (!id || !key) throw new Error("Paynow is not configured.");
  return { id, key };
}

export function mockPayments() {
  return process.env.PAYNOW_MOCK === "true";
}

export function toPaynowPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("263") && digits.length >= 11) return `0${digits.slice(3)}`;
  if (digits.startsWith("0")) return digits;
  if (digits.length === 9) return `0${digits}`;
  return digits;
}

export function isPaidStatus(status?: string | null) {
  return String(status || "").toLowerCase() === "paid";
}

export function paynowErrorMessage(error: unknown, fallback: string) {
  const raw = String(error || fallback);
  try {
    return decodeURIComponent(raw.replace(/\+/g, " "));
  } catch {
    return raw;
  }
}

function hashEntries(entries: [string, string][], key: string) {
  const payload = entries.map(([, value]) => value).join("") + key;
  const digest = typeof sha512 === "function" ? sha512(payload) : sha512.sha512(payload);
  return digest.toUpperCase();
}

async function postPaynow(url: string, entries: [string, string][], key: string) {
  const hash = hashEntries(entries, key);
  const body = new URLSearchParams(entries);
  body.set("hash", hash);
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const text = await res.text();
  return parsePaynowQuery(text);
}

export function parsePaynowQuery(raw: string) {
  const query: Record<string, string> = {};
  const text = raw.startsWith("?") ? raw.slice(1) : raw;
  for (const part of text.split("&")) {
    if (!part) continue;
    const eq = part.indexOf("=");
    const key = eq === -1 ? part : part.slice(0, eq);
    const value = eq === -1 ? "" : part.slice(eq + 1);
    query[decodeURIComponent(key.replace(/\+/g, " ")).toLowerCase()] = decodeURIComponent(value.replace(/\+/g, " "));
  }
  return query;
}

function urls(reference: string) {
  return {
    resulturl: `${appUrl()}/api/payments/paynow-result?ref=${encodeURIComponent(reference)}`,
    returnurl: `${appUrl()}/book/confirmation?ref=${encodeURIComponent(reference)}`,
  };
}

function toInitResult(data: Record<string, string>): PaynowInitResult {
  const status = String(data.status || "").toLowerCase();
  if (status === "error" || data.error) {
    return { success: false, error: paynowErrorMessage(data.error, "Paynow request failed."), status };
  }
  return {
    success: status === "ok",
    redirectUrl: data.browserurl,
    pollUrl: data.pollurl,
    instructions: data.instructions,
    status,
  };
}

export async function initiateCardPayment(input: {
  reference: string;
  email: string;
  description: string;
  amountUsd: number;
}): Promise<PaynowInitResult> {
  const { id, key } = credentials();
  const { resulturl, returnurl } = urls(input.reference);
  const data = await postPaynow(
    INIT_WEB,
    [
      ["id", id],
      ["reference", input.reference],
      ["amount", input.amountUsd.toFixed(2)],
      ["additionalinfo", input.description],
      ["returnurl", returnurl],
      ["resulturl", resulturl],
      ["status", "Message"],
    ],
    key,
  );
  return toInitResult(data);
}

export async function initiateEcoCashPayment(input: {
  reference: string;
  email: string;
  description: string;
  amountUsd: number;
  phone: string;
}): Promise<PaynowInitResult> {
  const { id, key } = credentials();
  const { resulturl, returnurl } = urls(input.reference);
  const data = await postPaynow(
    INIT_MOBILE,
    [
      ["id", id],
      ["reference", input.reference],
      ["amount", input.amountUsd.toFixed(2)],
      ["additionalinfo", input.description],
      ["returnurl", returnurl],
      ["resulturl", resulturl],
      ["authemail", readDotenv("PAYNOW_AUTH_EMAIL") || input.email],
      ["phone", toPaynowPhone(input.phone)],
      ["method", "ecocash"],
      ["status", "Message"],
    ],
    key,
  );
  return toInitResult(data);
}

export async function pollPaynow(pollUrl: string): Promise<PaynowInitResult> {
  const res = await fetch(pollUrl, { method: "POST" });
  const text = await res.text();
  return toInitResult(parsePaynowQuery(text));
}

export function parsePaynowUpdate(raw: string): PaynowInitResult {
  return toInitResult(parsePaynowQuery(raw));
}
