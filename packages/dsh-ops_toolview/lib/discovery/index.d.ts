/** Legacy Loader entry; the generic controller is kept separate from preset policy. */
import type { Context } from '../host/types.js';
export type { DiscoveryGate } from './controller.js';
export { mountDiscovery } from './controller.js';
export declare const name = "dsh-ops-discovery";
export declare const Config: import("../settings/schema.js").Descriptor & {
    '~standard': {
        version: 1;
        vendor: string;
        validate(value: unknown): {
            value: import("./config.js").DiscoveryConfig;
        } | {
            issues: {
                message: string;
            }[];
        };
    };
};
export declare function apply(root: Context, raw: unknown, gate?: import('./controller.js').DiscoveryGate): void;
