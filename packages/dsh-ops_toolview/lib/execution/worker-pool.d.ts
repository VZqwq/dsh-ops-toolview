import type { Context, SubprocessRuntime } from '../host/types.js';
import { type WorkerExchange } from './transport.js';
/** Terminate every pooled worker owned by this subprocess runtime. */
export declare function closeSubprocessPools(subprocess: SubprocessRuntime): void;
/**
 * Exchange one JSON request with a pooled `--serve` worker, falling back to
 * one-shot execution if the subprocess provider is mocked/wrapped, lacks piped
 * stdio, or the worker binary does not support `--serve`.
 */
export declare function exchangePooled(ctx: Context, subprocess: SubprocessRuntime, file: string, cwd: string, input: string, maxBytes: number, timeoutMs: number | undefined, signal?: AbortSignal, started?: () => void): Promise<WorkerExchange>;
