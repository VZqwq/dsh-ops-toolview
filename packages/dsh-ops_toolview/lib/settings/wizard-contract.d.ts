/**
 * The catalog wizard's wire contract.
 *
 * The browser half imports this module, so it holds types, two parsers and the
 * remote interface — no `node:` import and no host value, only type imports that the
 * client bundler erases.
 *
 * @module dsh-ops/settings/wizard-contract
 */
import type { RemoteResult } from '../host/types.js';
import type { ProposedTool } from './wizard-parse.js';
/** One selectable model: one option in the operator's dropdown. */
export interface WizardModel {
    /** Stable option key: `provider\u0000model`. */
    key: string;
    provider: string;
    /** The provider-neutral model id the request receives. */
    model: string;
    /** What the operator reads; provider and model, never a provider secret. */
    label: string;
}
/** The operator's pick. Nothing else is trusted from the page. */
export interface WizardChoice {
    provider: string;
    model: string;
}
/** One proposed entry this package refused, and the parser's reason. */
export interface WizardDiscard {
    id: string;
    reason: string;
}
/** The browser may choose how to save, but cannot supply catalog contents or a path. */
export interface WizardDecision {
    id: string;
    mode: 'merge' | 'replace' | 'cancel';
}
export interface WizardPreview {
    id: string;
    added: ProposedTool[];
    changed: {
        before: ProposedTool;
        after: ProposedTool;
    }[];
    omitted: ProposedTool[];
}
export declare function parseWizardDecision(value: unknown): WizardDecision;
/** What one run did. */
export interface WizardResult {
    status: 'written' | 'unchanged' | 'preview' | 'cancelled' | 'failed' | 'unavailable';
    answerProblem?: 'budget' | 'empty' | 'format' | 'batch';
    preview?: WizardPreview;
    backup?: string;
    message: string;
    /** The catalog document that was written, relative to the DSH home. */
    file?: string;
    /** Entries the run kept. */
    kept?: number;
    /** Proposals the parser refused; the run still writes the entries it kept. */
    discarded?: WizardDiscard[];
}
/** What the dropdown can offer right now. */
export interface WizardCatalog {
    status: 'completed' | 'unavailable';
    models: WizardModel[];
    /** Why the list is empty, or which model the last run used. */
    note?: string;
    /** The catalog the row is configured to read, relative to the DSH home. */
    target?: string;
    /** The option key of the route used last, when one is remembered. */
    selected?: string;
    /**
     * Why this row cannot be written, when its own configuration does not parse.
     *
     * A broken `toolIndexFile` is not the same state as an unset one: the reader refuses
     * the row either way, but the wizard can configure an unset path when saving.
     */
    problem?: string;
}
export interface WizardTarget {
    file: string;
    configured: boolean;
    reservedIds: string[];
    /** Absent if this host cannot reliably check the current catalog. */
    pending?: string[];
    /** User catalog host targets, not a claim that their bindings currently work. */
    collected?: string[];
    notListed?: string[];
    /** Last batch checked by this service on this exact document. */
    lastCheck?: {
        success: number;
        failed: number;
        unverified: number;
    };
    sources?: {
        source: string;
        inferred: boolean;
        count: number;
    }[];
    batchSize?: number;
    /** All catalog rows consume slots; only new targets need additional ones. */
    capacity?: {
        used: number;
        limit: number;
        available: number;
        overflow: number;
    };
    updates?: number;
    revision?: string;
}
/** The wizard's slice of the `opsSettings` remote. */
export interface WizardRemote {
    /** Read the effective catalog destination without enumerating providers. */
    wizardTarget(): Promise<RemoteResult<WizardTarget>>;
    /** List the models a model call may target, and the row's catalog path. */
    wizardModels(): Promise<RemoteResult<WizardCatalog>>;
    /** Generate once. Changes to an existing catalog require a separate decision. */
    wizardRun(choice: WizardChoice): Promise<RemoteResult<WizardResult>>;
    /** Consume the current preview without another model request. */
    wizardApply(decision: WizardDecision): Promise<RemoteResult<WizardResult>>;
    /** Remember the chosen route without calling it. */
    wizardRemember(choice: WizardChoice): Promise<RemoteResult<WizardCatalog>>;
}
/**
 * Validate one wire choice.
 *
 * The page may only pick a route: a provider and a model id, both bounded, both
 * ordinary host strings. Anything else is refused by name so a malformed request
 * cannot reach the model call.
 * @param value - the wire value.
 * @returns the parsed choice.
 */
export declare function parseWizardChoice(value: unknown): WizardChoice;
/** The dropdown key of one route; the page echoes it back unchanged. */
export declare function wizardKey(provider: string, model: string): string;
