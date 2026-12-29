import type { WizardLlm } from './wizard-actions.js';
import type { MaintenanceRequest } from './maintenance-contract.js';
import type { HostTool } from './wizard-tools.js';
export declare const checkName: string;
/** A single operator-initiated turn. No agent, shell, filesystem tools or secondary model call. */
export declare function propose(llm: WizardLlm, request: MaintenanceRequest, batch: HostTool[], signal: AbortSignal): Promise<Map<number, {
    name: string;
    description: string;
}>>;
