/** DSH 0.4 sandbox-policy boundary: resolve per-session policy and register writable roots. */
import type { Context, SandboxExecutionPolicy, Session } from './types.js';
export declare function resolveSessionPolicy(ctx: Context, session: Session): SandboxExecutionPolicy;
export declare function registerWritableRoot(ctx: Context, session: Session, directory: string): () => void;
