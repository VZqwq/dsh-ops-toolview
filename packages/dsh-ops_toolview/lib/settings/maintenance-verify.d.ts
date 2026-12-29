import type { Context } from '../host/types.js';
import type { IndexedTool } from '../ptc/tool-index.js';
import type { MaintenanceReport } from './maintenance-contract.js';
/** Verify host bindings in an isolated scope. No agent loop or target execution. */
export declare function verifyBindings(ctx: Context, items: IndexedTool[], report: MaintenanceReport): Promise<void>;
