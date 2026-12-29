import type { Context } from './types.js';
export { resolveSessionDirectory, currentSessionDirectory } from './workdir.js';
export type { DirectoryBasis } from './workdir.js';
export declare function service<T>(ctx: Pick<Context, 'get'>, name: string): T | undefined;
/** The Cordis 4.2 root symbol is the only supported root lookup. */
export declare function rootOf<T extends object>(ctx: T): T;
export declare function hostEntry(entry?: string): string | undefined;
export declare function profileLayer(): string;
export declare function hostEntryAnchor(entry?: string | undefined): string | undefined;
export declare function sameModule(a: string | undefined, b: string | undefined): boolean;
/** The host's own scope helpers; DSH 0.4 exposes them from `@deepseek-ai/dsh-scope`. */
export type ScopeHelpers = typeof import('@deepseek-ai/dsh-scope');
export declare function loadScopes(): Promise<ScopeHelpers>;
export declare function loadUserMessage(): Promise<typeof import('@deepseek-ai/dsh-llm').createUserMessage>;
