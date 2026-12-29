/** Per-tool replacement through the host's scoped restriction and guard APIs.
 * Only explicit reviewed selections are masked. Missing selected counterparts
 * block the affected scope and restore its official tools until readiness returns.
 */
import type { Context } from './host/types.js';
export { resolveHidingConfig } from './config.js';
export declare const name = "dsh-ops-hide-official";
export declare const Config: import("./settings/schema.js").Descriptor & {
    '~standard': {
        version: 1;
        vendor: string;
        validate(value: unknown): {
            value: import("./official-tool-config.js").HidingConfig;
        } | {
            issues: {
                message: string;
            }[];
        };
    };
};
export declare function apply(root: Context, raw?: unknown): void;
