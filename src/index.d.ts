export interface DataToAIOptions {
  apiKey?: string;
  baseUrl?: string;
  timeoutMs?: number;
}

export interface QueryOptions {
  cursor?: string;
  quoteOnly?: boolean;
  mode?: "auto" | "sample";
  maxCharge?: string | number;
  idempotencyKey?: string;
}

export interface FindFilters {
  q?: string;
  platform?: string;
  category?: string;
  limit?: number;
}

export declare class DataToAIError extends Error {
  status: number;
  code: string;
  payload: unknown;
  constructor(
    message: string,
    opts?: { status?: number; code?: string; payload?: unknown }
  );
}

export declare class DataToAI {
  apiKey: string;
  baseUrl: string;
  timeoutMs: number;
  constructor(options?: DataToAIOptions);
  query<T = Record<string, unknown>>(
    capability: string,
    params?: Record<string, unknown>,
    options?: QueryOptions
  ): Promise<T>;
  quote(
    capability: string,
    params?: Record<string, unknown>
  ): Promise<Record<string, unknown>>;
  find(filters?: FindFilters): Promise<Record<string, unknown>>;
  describe(capabilityId: string): Promise<Record<string, unknown>>;
  account(): Promise<Record<string, unknown>>;
  mcpRpc(rpcPayload: unknown): Promise<unknown>;
}

export default DataToAI;
