import type { AuthUser } from "@/types/auth";

export interface ApiSuccessEnvelope<T> {
  success: true;
  data: T;
}

interface ApiErrorPayload {
  error?: string;
  message?: string | string[];
  statusCode?: number;
  success?: false;
}

interface SessionClearedEvent {
  reason: "manual" | "refresh-failed";
  type: "session-cleared";
}

type SessionEvent = SessionClearedEvent;
type SessionListener = (event: SessionEvent) => void;

export class ApiError extends Error {
  code?: string;
  details?: unknown;
  status: number;

  constructor(message: string, status: number, options?: { code?: string; details?: unknown }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = options?.code;
    this.details = options?.details;
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, "body" | "headers"> {
  body?: BodyInit | object | null;
  headers?: HeadersInit;
  requiresAuth?: boolean;
  retryOnUnauthorized?: boolean;
}

interface AuthSessionPayload {
  accessToken: string;
  user: AuthUser;
}

const sessionListeners = new Set<SessionListener>();

let accessToken: string | null = null;
let refreshPromise: Promise<AuthSessionPayload | null> | null = null;

function getApiBaseUrl(): string {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiBaseUrl) {
    throw new Error("Falta NEXT_PUBLIC_API_URL para inicializar el API client.");
  }

  return apiBaseUrl.replace(/\/+$/, "");
}

function buildUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getApiBaseUrl()}${normalizedPath}`;
}

function isRawBody(body: ApiRequestOptions["body"]): body is BodyInit {
  return (
    body instanceof Blob ||
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    typeof body === "string"
  );
}

function emitSessionCleared(reason: SessionClearedEvent["reason"]) {
  sessionListeners.forEach((listener) => {
    listener({
      reason,
      type: "session-cleared",
    });
  });
}

function setAccessToken(nextAccessToken: string | null) {
  accessToken = nextAccessToken;
}

function clearSession(reason: SessionClearedEvent["reason"]) {
  accessToken = null;
  emitSessionCleared(reason);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSuccessEnvelope<T>(value: unknown): value is ApiSuccessEnvelope<T> {
  return isPlainObject(value) && value.success === true && "data" in value;
}

function normalizeErrorMessage(payload: unknown, fallback: string): string {
  if (!isPlainObject(payload)) {
    return fallback;
  }

  const { message } = payload as ApiErrorPayload;

  if (Array.isArray(message)) {
    return message.join(", ");
  }

  if (typeof message === "string" && message.trim().length > 0) {
    return message;
  }

  if (typeof payload.error === "string" && payload.error.trim().length > 0) {
    return payload.error;
  }

  return fallback;
}

async function parseResponseBody(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return text.length > 0 ? text : null;
}

function createHeaders(headers?: HeadersInit, body?: ApiRequestOptions["body"]): Headers {
  const nextHeaders = new Headers(headers);

  if (body !== null && body !== undefined && !isRawBody(body) && !nextHeaders.has("Content-Type")) {
    nextHeaders.set("Content-Type", "application/json");
  }

  if (!nextHeaders.has("Accept")) {
    nextHeaders.set("Accept", "application/json");
  }

  if (accessToken && !nextHeaders.has("Authorization")) {
    nextHeaders.set("Authorization", `Bearer ${accessToken}`);
  }

  return nextHeaders;
}

function normalizeBody(body: ApiRequestOptions["body"]): BodyInit | undefined {
  if (body === null || body === undefined) {
    return undefined;
  }

  if (isRawBody(body)) {
    return body;
  }

  return JSON.stringify(body);
}

async function refreshAccessToken(): Promise<AuthSessionPayload | null> {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    try {
      const response = await fetch(buildUrl("/auth/refresh"), {
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
        method: "POST",
      });

      const payload = await parseResponseBody(response);

      if (!response.ok || !isSuccessEnvelope<AuthSessionPayload>(payload)) {
        clearSession("refresh-failed");
        return null;
      }

      setAccessToken(payload.data.accessToken);
      return payload.data;
    } catch {
      clearSession("refresh-failed");
      return null;
    }
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

async function request<T>(
  path: string,
  options: ApiRequestOptions = {},
  hasRetried = false
): Promise<T> {
  const {
    body,
    credentials = "include",
    headers,
    requiresAuth = true,
    retryOnUnauthorized = requiresAuth,
    ...rest
  } = options;

  const nextHeaders = createHeaders(headers, body);

  if (!requiresAuth) {
    nextHeaders.delete("Authorization");
  }

  const response = await fetch(buildUrl(path), {
    ...rest,
    body: normalizeBody(body),
    credentials,
    headers: nextHeaders,
  });

  if (response.status === 401 && requiresAuth && retryOnUnauthorized && !hasRetried && path !== "/auth/refresh") {
    const refreshedSession = await refreshAccessToken();

    if (refreshedSession?.accessToken) {
      return request<T>(path, options, true);
    }
  }

  const payload = await parseResponseBody(response);

  if (!response.ok) {
    throw new ApiError(normalizeErrorMessage(payload, response.statusText || "Request failed"), response.status, {
      code: isPlainObject(payload) && typeof payload.error === "string" ? payload.error : undefined,
      details: payload,
    });
  }

  if (payload === null) {
    return null as T;
  }

  if (isSuccessEnvelope<T>(payload)) {
    return payload.data;
  }

  return payload as T;
}

export const apiClient = {
  delete: <T>(path: string, options?: ApiRequestOptions) =>
    request<T>(path, { ...options, method: "DELETE" }),
  get: <T>(path: string, options?: ApiRequestOptions) =>
    request<T>(path, { ...options, method: "GET" }),
  patch: <T>(path: string, body?: ApiRequestOptions["body"], options?: ApiRequestOptions) =>
    request<T>(path, { ...options, body, method: "PATCH" }),
  post: <T>(path: string, body?: ApiRequestOptions["body"], options?: ApiRequestOptions) =>
    request<T>(path, { ...options, body, method: "POST" }),
  put: <T>(path: string, body?: ApiRequestOptions["body"], options?: ApiRequestOptions) =>
    request<T>(path, { ...options, body, method: "PUT" }),
};

export function subscribeToSessionEvents(listener: SessionListener) {
  sessionListeners.add(listener);

  return () => {
    sessionListeners.delete(listener);
  };
}

export function storeAccessToken(nextAccessToken: string | null) {
  setAccessToken(nextAccessToken);
}

export function clearStoredSession(reason: SessionClearedEvent["reason"] = "manual") {
  clearSession(reason);
}

export function resetApiClientForTests() {
  accessToken = null;
  refreshPromise = null;
  sessionListeners.clear();
}
