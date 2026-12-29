import type { WizardDiscard, WizardPreview } from './wizard-contract.js';
import type { ProposedTool } from './wizard-parse.js';
export interface CatalogPlan {
    preview: WizardPreview;
    merged: string;
    replacement: string;
    discarded: WizardDiscard[];
}
/** Keep original spelling, ordering and metadata unless replacement is explicitly chosen. */
export declare function planCatalog(previous: string | undefined, proposals: readonly ProposedTool[], hosts: ReadonlySet<string>, refused: WizardDiscard[]): CatalogPlan | undefined;
