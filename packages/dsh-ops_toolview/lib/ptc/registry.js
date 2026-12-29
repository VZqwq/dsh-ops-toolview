import { isPtcScopeSync, mountPtcRoot } from '../host/tool-registry.js';
/** The model-facing program entry name of a PTC root registry. */
export const PTC_ENTRY_NAME = 'run_code';
/**
 * Select a fresh PTC root registry in `ctx`'s scope.
 *
 * `PtcToolRegistry` reads its call allowance and concurrency limits from the
 * host 0.3.0 registry configuration (`maxSubCallsPerMinute`,
 * `maxParallelSubCalls`); OPS supplies only the entry name and optional runtime.
 * @param ctx - the context whose scope selects the root.
 * @param options - entry overrides passed to the host registry.
 * @returns the disposer that removes the root selection.
 */
export function mountPtcRegistry(ctx, options = {}) {
    return mountPtcRoot(ctx, { ...options, name: options.name ?? PTC_ENTRY_NAME });
}
/**
 * Whether a scope currently selects a PTC root registry.
 * @param tools - the host tools service.
 * @param scope - the agent scope to test.
 * @returns true when the scope's selected root is a PTC registry.
 */
export function ptcRootSelected(tools, scope) {
    return isPtcScopeSync(tools, scope);
}
