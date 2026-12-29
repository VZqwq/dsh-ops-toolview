import { type MaintenanceRequest, type MaintenanceReport } from './maintenance-contract.js';
import type { Context } from '../host/types.js';
import type { WizardCatalog, WizardChoice, WizardDecision, WizardResult, WizardTarget } from './wizard-contract.js';
/** The model service this module needs; narrowed because the plugin cannot use the host types. */
export interface WizardLlm {
    listProviders(): readonly {
        id: string;
        name?: string;
    }[];
    listModels(provider: string): Promise<readonly {
        id: string;
        name?: string;
    }[]>;
    stream(options: Record<string, unknown>): AsyncIterable<{
        type: string;
        text?: string;
        block?: {
            type: string;
            name?: string;
            arguments?: string;
        };
        reason?: {
            kind?: string;
        };
    }>;
}
/** The tool registry slice the enumeration needs. */
type WizardDefinitions = readonly {
    name: string;
    description?: string;
}[];
export interface WizardToolRegistry {
    definitions?(): WizardDefinitions;
    getAll?(): WizardDefinitions;
    registered?: unknown;
    registrations?: {
        getAll?(): WizardDefinitions;
    };
}
/** The settings service, narrowed to the one write the wizard performs. */
export interface WizardSettings {
    update(namespace: string, value: unknown): Promise<unknown>;
}
/** How one wizard service is constructed. */
export interface WizardActionOptions {
    context: Context;
    /** The composed row configuration the mounted fiber owns. */
    config?: () => unknown;
    env?: NodeJS.ProcessEnv;
    /** Wall-clock budget of one model call. */
    timeoutMs?: number;
    /** Clock used for one-use catalog previews. */
    now?: () => number;
    /** Injected in tests; each defaults to the host service of that name. */
    llm?: () => WizardLlm | undefined;
    tools?: () => WizardToolRegistry | undefined;
    settings?: () => WizardSettings | undefined;
}
/** The catalog the wizard writes when the row names none; also what it then configures. */
export declare const WIZARD_CATALOG_FILE = "ops-tools.user.json";
export declare class WizardActions {
    private pending?;
    private readonly options;
    withReset(restore: (revision: number) => Promise<boolean>, revision: number): Promise<boolean>;
    private running;
    private failures;
    private lastCheck?;
    private now;
    constructor(options: WizardActionOptions);
    private home;
    private llm;
    private registry;
    private settings;
    /**
     * The catalog document the `ops-ptc` row is configured to read.
     *
     * A row whose configuration cannot be parsed is reported, not treated as unset: the
     * reader will refuse that row on mount, so silently writing the default document
     * would leave the operator with a file nothing loads and no reason why.
     * @returns the configured value, the parse error, or neither when the row names none.
     */
    targetState(): {
        configured?: string;
        error?: string;
    };
    /** Read-only inventory for an operator draft. No model or settings writes. */
    maintenanceTarget(): WizardTarget;
    private inventory;
    /** The configured catalog path, when the row names one and parses. */
    target(): string | undefined;
    /** The route the operator used last, when one is remembered. */
    remembered(): WizardChoice | undefined;
    /**
     * A promise that only ever rejects, used to bound one model call.
     *
     * `AbortSignal.timeout` is a request, not a guarantee: an AsyncIterable that never
     * returns and never observes the signal would keep the operator's click pending
     * forever. Racing the iteration with this is what makes the deadline real.
     * @param ms - the wall-clock budget.
     * @returns a promise that rejects once the budget expires.
     */
    private deadline;
    /**
     * The routes the host will actually serve right now.
     *
     * `run` cannot trust the dropdown: a remote caller can name any provider and model it
     * likes, and spending the operator's quota on a route the host does not offer — or one
     * a row deliberately hid — is exactly the kind of request this check refuses before
     * the first byte is streamed.
     * @returns the offered routes and, when nothing is offered, why.
     */
    private offered;
    /**
     * List every route the host offers, plus this row's catalog path.
     * @returns the dropdown contents; an empty list carries the reason.
     */
    models(): Promise<WizardCatalog>;
    /**
     * Generate a proposal and request a decision before changing an existing catalog.
     * @param choice - the route the operator picked.
     * @returns what was written, or why nothing was.
     */
    run(choice: WizardChoice): Promise<WizardResult>;
    /**
     * The body of one run, serialized by {@link run}.
     * @param choice - the route the operator picked.
     * @returns what was written, or why nothing was.
     */
    private executeRun;
    /** Apply exactly the reviewed answer. A stale tab cannot overwrite a later run. */
    apply(decision: WizardDecision): Promise<WizardResult>;
    /** A single visible, explicitly submitted request. No agent or executable tools. */
    maintain(input: MaintenanceRequest, signal: AbortSignal): Promise<MaintenanceReport>;
    private save;
    /**
     * Remember one route without calling it.
     * @param choice - the route to store.
     * @returns the refreshed list.
     */
    remember(choice: WizardChoice): Promise<WizardCatalog>;
    /**
     * Store the route the operator used last.
     * @param choice - the route to store.
     * @returns the failure text, or undefined when it was stored.
     */
    private writeMemory;
    /**
     * Point the row at the document the wizard wrote, but only when it names none.
     *
     * Writing the file without this leaves a catalog nothing reads, so the setting is
     * part of the action rather than a separate step the operator has to discover.
     * @returns the failure text, or undefined when the row already reads it or the host
     *   accepted the write.
     */
    private configureRow;
}
export {};
