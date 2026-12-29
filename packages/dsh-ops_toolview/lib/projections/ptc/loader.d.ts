import type { ToolDefinition } from '../../host/types.js';
import type { ApiName } from '../../ptc/config.js';
export declare function sdkDefinition(allowed: readonly ApiName[], execute: ToolDefinition['execute']): ToolDefinition;
export declare function requestedApis(args: unknown, allowed: readonly ApiName[]): ApiName[] | string;
