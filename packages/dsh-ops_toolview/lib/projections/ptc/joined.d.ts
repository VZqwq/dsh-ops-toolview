import type { ToolDefinition } from '../../host/types.js';
type Execute = ToolDefinition['execute'];
/** Strip the projection flag before dispatch. Top-level Native calls still render numbered rows. */
export declare function withJoinedRead(tool: string, execute: Execute, shared?: boolean): Execute;
export {};
