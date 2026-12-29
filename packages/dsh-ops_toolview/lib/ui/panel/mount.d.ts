/** Opt-in capture. A disabled row registers nothing and starts no filesystem work. */
import type { Context } from '../../host/types.js';
import { resolvePanelConfig } from './collect.js';
export declare const name = "dsh-ops-panel";
export { resolvePanelConfig };
export declare const Config: import("../../settings/schema.js").Descriptor & {
    '~standard': {
        version: 1;
        vendor: string;
        validate(value: unknown): {
            value: import("./types.js").PanelConfig;
        } | {
            issues: {
                message: string;
            }[];
        };
    };
};
export declare function apply(ctx: Context, rawConfig: unknown): void;
