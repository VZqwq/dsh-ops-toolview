import { type ToolStepLike } from '../host/tool-registry.js';
/** Read one definition list without schema cloning or per-name lookups. */
export declare const surfaceOf: (tools: unknown, scope?: object, stepOrSet?: ToolStepLike) => string;
/** Recover names from a registration-identity key. */
export declare const surfaceNames: (surface: string) => string[];
/** Omit the model step only when inspecting registrations rather than a prepared step. */
export declare const visibleNames: (tools: unknown, scope?: object, stepOrSet?: ToolStepLike) => string[];
