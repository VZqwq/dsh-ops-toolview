/** Explicit host-shell denial: hide and refuse the selected host tools per Agent. */
import type { Context } from '../host/types.js';
import type { ResolvedConfig } from '../config.js';
/**
 * Apply `shellPolicy: 'deny-host-shell'` for this consumer: restrict the denied
 * host tools per Agent and refuse their execution through the pre-execute
 * waterfall. The restrictions lift on Agent disposal and plugin teardown.
 * @param ctx - the consumer's plugin context (needs the `tools` service).
 * @param config - the resolved row configuration carrying shellPolicy and deniedHostTools.
 */
export declare function installHostShellDenial(ctx: Context, config: ResolvedConfig): void;
