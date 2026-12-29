import type { Agent, Context, Session } from './types.js';
export interface DirectoryBasis {
    readonly cwd: string;
    readonly source: 'workingDirectory';
}
export declare function resolveSessionDirectory(ctx: Context, agent: Agent | undefined, signal?: AbortSignal): Promise<DirectoryBasis>;
export declare function currentSessionDirectory(ctx: Context, session: Session): string;
