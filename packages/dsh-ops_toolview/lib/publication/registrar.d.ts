/** Source-layer publication only; no provider or projection policy lives here. */
import type { Agent, Context, ToolDefinition, ToolRunContext, ToolActivationContext } from '../host/types.js';
import type { Outcome } from '../kernel/outcome.js';
export interface PublicationGrant {
    readonly consumer: object;
    readonly agent: Agent;
    readonly token: object;
    /** Captured at grant creation; changing entitlement/token requires revoke + grant. */
    readonly entitled: boolean;
    dispatch(args: unknown, exec: ToolRunContext): Promise<unknown>;
    /**
     * Synchronous presentation predicate evaluated inside the 0.3.0 `whenSync`
     * admission. It must return a boolean and must not start asynchronous work:
     * the admission path never awaits it. Asynchronous presentation declares its
     * own synchronous admission through `presentSync`, which is read in
     * preference to this field and prevents this predicate from being invoked.
     */
    present?(activation: ToolActivationContext): boolean;
    /**
     * Explicit synchronous admission predicate for asynchronous presentation.
     * Evaluated inside `whenSync`; it may read only in-memory state and never
     * assembles a presentation. An `async present` without this field is not
     * admissible: admission will not call it or treat its Promise as a verdict.
     */
    presentSync?(scope: object): boolean;
    /** Outcome for a caller whose grants exist but none is entitled: a deferred-selection pointer, not a silent dead end (#968). */
    deferred?(): Outcome<never> | undefined;
    cancel?(): void;
}
export interface PublicationLease {
    grant(grant: PublicationGrant): () => void;
    ready(): Promise<void>;
    dispose(): void;
}
type Canonical = Omit<ToolDefinition, 'name' | 'execute'>;
/** Whether `tool` is a live publication registered through a conditional grant. */
export declare function isConditionalPublication(tool: ToolDefinition): boolean;
/** Exact live source identity; a matching name or output contract grants nothing. */
export declare function ownsPublication(ctx: Context, tool: ToolDefinition): boolean;
/**
 * Return the live definition currently registered by this registrar for
 * `(scope, name)`, even when conditional admission (`whenSync`) currently
 * excludes it from the published view (e.g. unselected on-demand PTC bindings).
 */
export declare function publishedDefinition(ctx: Context, scope: object | undefined, name: string): ToolDefinition | undefined;
/**
 * Acquire under a stable plugin-owned scoped context, whose lifetime must cover
 * every consumer. All acquires for a scope/name must share that owner context
 * and canonical object. Only explicit grant membership changes rotate identity.
 *
 * Entitlement and dispatch are snapshotted on grant insertion. There are no live
 * positive predicates: narrowing or transferring authority requires explicit
 * revocation and regrant, rotating the definition outside step preparation.
 * A source discovered in this lifecycle permanently suppresses fallback.
 * Descendant leases share the ancestor source owner and its single definition.
 * Same-layer foreign insertion still fails at the host's duplicate check before
 * tools/change; transparent takeover of that case is deliberately unsupported.
 */
export declare function acquire(ctx: Context, scope: object | undefined, name: string, canonical: Canonical): Promise<PublicationLease>;
export {};
