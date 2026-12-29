import type { HostTool } from './wizard-tools.js';
interface Definition extends Partial<HostTool> {
    name: string;
    parameters?: unknown;
    plugin?: unknown;
    pluginName?: unknown;
}
export interface Candidate extends HostTool {
    source: string;
    inferred: boolean;
    fingerprint: string;
}
export declare function candidate(tool: HostTool, definition: Definition): Candidate;
/** Keep a whole source if it fits both the catalog and 8,192 output tokens at 128 per tool. */
export declare function nextBatch(tools: Candidate[], known: Pick<ReadonlySet<string>, 'has'>, available: number): Candidate[][];
export {};
