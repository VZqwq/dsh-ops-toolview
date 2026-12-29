import { type ResolvedConfig } from '../config.js';
import { type DisclosurePolicy, type PtcConfig } from '../ptc/config.js';
import { type Field } from '../settings/schema.js';
import type { ModeId } from './types.js';
/** Maximum UTF-8 byte length accepted for `ops-ptc` `personaSuffix`. */
export declare const MAX_PERSONA_SUFFIX_BYTES = 8192;
/** Maximum line count accepted for `ops-ptc` `personaSuffix`. */
export declare const MAX_PERSONA_SUFFIX_LINES = 120;
/** One mode row's resolved configuration. */
export interface ModeConfig extends ResolvedConfig {
    allowedTools: PtcConfig['allowedTools'];
    toolIndexFile: PtcConfig['toolIndexFile'];
    pinnedHostTools?: PtcConfig['pinnedHostTools'];
    /** Instruction files the `ops-ptc` preset's `agent-instructions` row looks for; undefined keeps the host default. */
    instructionFileCandidates: readonly string[] | undefined;
    /** Optional persona suffix appended to the `ops-ptc` preset's `persona` row; undefined keeps upstream untouched. */
    personaSuffix: string | undefined;
    /** Optional `thresholdRatio` for `ops-ptc`'s `compaction-basic` row. */
    compactionThresholdRatio: number | undefined;
    /** Optional `compactionRetries` for `ops-ptc`'s `compaction-basic` row. */
    compactionRetries: number | undefined;
    alwaysLoaded: PtcConfig['alwaysLoaded'];
    /** Explicit first-round disclosure tier; the default 'on-demand' is the legacy path (#986). */
    disclosurePolicy: DisclosurePolicy;
    /** Publish Bash for this preset's sessions. */
    bash: boolean;
    /** Hide the official Windows shell by default while Bash is available. */
    hidePwsh: boolean;
    /** Hide the official file tools this mode replaces (gated by the bundle switch). */
    hideOfficialTools: boolean;
    /** Publish the discovery entry to this preset's sessions (gated by the bundle switch). */
    dynamicTools: boolean;
    /** Publish baseline file tools independently of progressive discovery. */
    residentTools: boolean;
    /** Append batching guidance to PTC tool results (YAML-only; defaults on for OPS PTC). */
    batchingGuidance: boolean;
    /** Emit one structured line per delivered batching notice (YAML-only diagnostics). */
    batchingTelemetry: boolean;
}
/** Every key a mode row accepts: the settings each enhanced preset really reads. */
export declare const MODE_CONFIG_KEYS: readonly string[];
/**
 * Validate one mode row's config.
 * @param rawConfig - the loader row's config value.
 * @param mode - when supplied, enforces Minimal's lack of resident file tools.
 * @returns the resolved configuration.
 * @throws ConfigError naming an unknown or malformed key.
 */
export declare function resolveModeConfig(rawConfig?: unknown, mode?: ModeId): ModeConfig;
/**
 * Editable settings fields for one mode row, in the order the host renders them.
 * @param mode - the mode the row enables.
 * @returns field descriptors for the row settings form.
 */
export declare function modeFields(mode: ModeId): Record<string, Field>;
/**
 * The settings descriptor one mode component exports as `Config`.
 * @param mode - the mode the row enables.
 * @returns a settings descriptor that validates with {@link resolveModeConfig}.
 */
export declare function modeConfigForm(mode: ModeId): import("../settings/schema.js").Descriptor & {
    '~standard': {
        version: 1;
        vendor: string;
        validate(value: unknown): {
            value: {
                publishBashTool: boolean;
                promptPolicy: boolean;
            };
        } | {
            issues: {
                message: string;
            }[];
        };
    };
};
