import { type RegistrationLookup } from '../adapter/dsh/registration.js';
import type { Context, PtcToolRegistryOptions, ToolDefinition, ToolsService } from './types.js';
/** The members of the DSH 0.4 tools service this boundary reads. */
type HostTools = Omit<ToolsService, 'register'> & RegistrationLookup<ToolDefinition> & {
    register(definition: ToolDefinition): () => void;
    readonly registrations?: {
        getAll?(scope?: object): readonly ToolDefinition[];
    };
    names?(scope?: object): ToolNameView | undefined;
    selectRoot?(scope?: object): SelectedToolRootLike | undefined;
};
interface SelectedToolRootLike {
    readonly renderSdk?: unknown;
    getAll?(scope?: object): readonly ToolDefinition[];
    bindings?(scope: unknown, step: ToolStepLike): readonly ToolDefinition[];
    binding?(name: string, scope: unknown, step: ToolStepLike): ToolDefinition | undefined;
    declaredBy?(step: ToolStepLike): boolean;
}
/** One scope's name view as the host publishes it. */
export interface ToolNameView {
    readonly restrictable?: ReadonlySet<string>;
    readonly known?: ReadonlySet<string>;
}
/** Snapshot of the entries one model step declared (DSH 0.4 `ToolStep`). */
export interface ToolStepLike {
    readonly agent: object;
    readonly declarations: readonly ToolDefinition[];
    declares(definition: ToolDefinition): boolean;
}
/** Execution or prompt-assembly context carrying a model step. */
export interface ToolStepCarrier {
    readonly toolStep?: ToolStepLike;
    /** Carrier name the shared harness uses for the same captured `ToolStep`. */
    readonly toolSet?: ToolStepLike;
}
export interface ToolConditionalOptions {
    readonly whenSync?: (scope: object) => boolean;
}
/** Mount the PTC root in the calling scope. */
export declare function mountPtcRoot(ctx: Context, options: PtcToolRegistryOptions): () => void;
/** The tools service of one context, or undefined when the context carries none. */
export declare function getTools(ctx: unknown): HostTools | undefined;
/** Read the model step one execution or assembly context carries. */
export declare function executionToolStep(carrier?: ToolStepCarrier | null): ToolStepLike | undefined;
/** Error raised when a caller needs a tools-service reader the host does not publish. */
export declare class MissingToolReaderError extends Error {
}
/** Whether `error` reports a missing host reader rather than a failed read. */
export declare function isMissingToolReader(error: unknown): boolean;
/**
 * Record (or replace) the names one scope currently masks.
 * @param tools - the host tools service.
 * @param scope - the masked scope.
 * @param names - every name the mask hides; an empty list clears the record.
 */
export declare function noteMaskedNames(tools: unknown, scope: object, names: readonly string[]): void;
/** The names one scope currently masks, as its controller last decided. */
export declare function maskedNames(tools: unknown, scope?: object): ReadonlySet<string>;
/**
 * Synchronously test whether `scope` currently selects a PTC root registry.
 *
 * A selected-root read of a native root resolves the service's registrations,
 * which cannot re-enter while `ctx.tools` is already walking inclusions. A PTC
 * root answers its program entry without that re-entry, so a successful entry
 * list while the registration view is busy proves the PTC root even when an
 * execution-host registry wraps it and hides its `bindings()` method.
 */
export declare function isPtcScopeSync(tools: unknown, scope?: object): boolean;
/**
 * List tool definitions visible to `scope` (optionally pinned by a model step).
 * A step's declarations are the host's own admission snapshot; the selected
 * root still decides whether each offered entry is the exact object the step
 * declared, and masked and withdrawn definitions are projected out.
 */
export declare function toolDefinitions(tools: unknown, scope?: object, stepOrSet?: ToolStepLike): readonly ToolDefinition[];
/** Look up one registered/visible tool definition across Native and PTC roots. */
export declare function toolLookup(tools: unknown, name: string, scope?: object): ToolDefinition | undefined;
/**
 * Whether a caller's model step admits exactly `definition`.
 *
 * The host registry answers through the selected root: a native entry or an
 * admitted PTC binding, and `toolExecutable` is the normal check. A host that
 * dispatches a declared conditional definition while ignoring its current scope
 * admission (#934 shape) still names that definition in the step; that direct
 * declaration is the same step identity, and the projection's own refusal then
 * decides between deferred selection and denial instead of reading as an
 * unrelated registration.
 * @param tools - the host tools service.
 * @param name - the definition's public name.
 * @param scope - the agent whose step is executing.
 * @param stepOrSet - the captured model step on the execution context.
 * @param definition - the exact definition the caller is about to run.
 * @returns whether this step names that definition.
 */
export declare function stepAdmitsDefinition(tools: unknown, name: string, scope: object | undefined, stepOrSet: ToolStepLike | undefined, definition: ToolDefinition | undefined): boolean;
/** Resolve the executable tool definition for `name` in `scope` and optional step. */
export declare function toolExecutable(tools: unknown, name: string, scope?: object, stepOrSet?: ToolStepLike): ToolDefinition | undefined;
/** Enumerate the tools a settings catalog may describe. */
export declare function toolCatalog(tools: unknown): readonly ToolDefinition[];
/**
 * Register a conditionally visible tool through the host's inclusion API.
 * `whenSync` must read only in-memory state and the selected-root state; the
 * included view is re-read on every query, so the host gates admission itself.
 */
export declare function registerConditional(tools: unknown, definition: ToolDefinition, options?: ToolConditionalOptions): () => void;
/**
 * Capture the host's own admission snapshot for one Agent for presentation
 * probes. The returned `ToolStep` declares exactly the entries the selected
 * root offers now; the record of withdrawn conditional definitions is lifted
 * for those entries because the host offers them again.
 */
export declare function buildToolStepSnapshot(tools: unknown, scope?: object): ToolStepLike | undefined;
/** Read one scope's inherited name view. `undefined` means the host publishes none. */
export declare function toolNameView(tools: unknown, scope?: object): ToolNameView | undefined;
/** Read inherited restrictable tool names. */
export declare function toolRestrictableNames(tools: unknown, scope?: object): ReadonlySet<string> | undefined;
/** Conditional definitions this boundary registered that `scope` can reach. */
export declare function toolConditionalDefinitions(tools: unknown, scope?: object): readonly ToolDefinition[];
/** Assert the host exposes a tools service before a publication lifecycle uses it. */
export declare function assertToolsService(tools: unknown): HostTools;
export {};
