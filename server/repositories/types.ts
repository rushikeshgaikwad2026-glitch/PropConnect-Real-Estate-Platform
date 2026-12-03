/**
 * Shared persistence contract helper allowing repository interfaces to be
 * implemented synchronously (in-memory preview) or asynchronously (PostgreSQL).
 */
export type Awaitable<T> = T | Promise<T>;
