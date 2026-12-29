import type { WizardChoice } from './wizard-contract.js';
export interface MaintenanceRequest {
    route: WizardChoice;
    draft: string;
    revision: string;
    retry?: string[];
}
export interface MaintenanceReport {
    success: string[];
    failed: string[];
    unverified: string[];
    remaining: number;
    saved: boolean;
    problem?: string;
}
export declare function parseMaintenance(value: unknown): MaintenanceRequest;
