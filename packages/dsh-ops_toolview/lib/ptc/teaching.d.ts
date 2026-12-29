import type { SandboxMode } from '../host/types.js';
import type { BatchingCategory } from './latch.js';
/** Identity of the guidance in the host message source. */
export declare const BATCHING_GUIDANCE_ID = "batching-guidance";
/** Revision of the guidance text; bump it when the wording or the file format changes. */
export declare const BATCHING_GUIDANCE_REVISION = "13";
/**
 * Host source kind for guidance delivered as a user-role message.
 *
 * The message keeps `role: 'user'`, so the model still reads it as the
 * instruction that governs the task. The plugin kind is what tells the client
 * this injection is not human input: Chat files an unknown kind under its
 * producer and draws no user bubble for it.
 */
export declare const BATCHING_GUIDANCE_SOURCE_KIND = "dsh-ops:batching-guidance";
/** Identity of a short correction, kept separate from the one-time lesson. */
export declare const BATCHING_NOTICE_ID = "batching-notice";
/** Source kind reserved for short corrective notices; the full lesson uses guidance kind once. */
export declare const BATCHING_NOTICE_SOURCE_KIND = "dsh-ops:batching-notice";
declare module '@deepseek-ai/dsh-llm/types' {
    interface MessageSourceMap {
        'dsh-ops:batching-guidance': {
            readonly kind: 'dsh-ops:batching-guidance';
            readonly contributor: string;
            readonly revision: string;
            readonly turn: number;
            readonly step: number;
        };
        'dsh-ops:batching-notice': {
            readonly kind: 'dsh-ops:batching-notice';
            readonly contributor: string;
            readonly revision: string;
            readonly turn: number;
            readonly step: number;
        };
    }
}
/**
 * Load the batch-call guidance from an editable Markdown file.
 * The file is read once per location and cached; an unreadable or empty file
 * yields '' so delivery is skipped instead of failing a tool result.
 * @param filePath - optional override location (absolute path or file URL).
 * @returns the trimmed guidance text, or '' when it cannot be read.
 */
export declare function loadBatchingGuidance(filePath?: string | URL): string;
/**
 * What one PTC scope actually publishes, in public tool names.
 *
 * The guidance file teaches progressive disclosure, and its loader lesson assumes
 * `ops_load_sdk` is reachable. The loader is only published while dynamic loading is
 * on, so the same text must not reach a scope that has none: it would spend a round
 * trip in that scope on a call that cannot succeed.
 */
export type OutputMode = 'inspect' | 'return' | 'console' | 'neutral';
/** Selects the output API from the host's explicit PTC instructions. */
export declare function outputModeFromInstructions(instructions: string): OutputMode;
export interface GuidanceSurface {
    /** Whether the scope publishes `ops_load_sdk`. */
    readonly loader: boolean;
    /** Public names the scope publishes without loading. */
    readonly resident: readonly string[];
    /** Public names the loader can add, empty when the scope publishes no loader. */
    readonly loadable: readonly string[];
    /**
     * The session's current sandbox mode, read from the host policy.
     *
     * When present, the lesson states this mode and keeps only its own tier; when
     * absent, the shipped three-tier lesson is delivered unchanged.
     */
    readonly sandbox?: SandboxMode;
    /** Host instruction for displaying execution output. */
    readonly outputMode: OutputMode;
}
/** The heading that starts the loader lesson in the guidance file. */
export declare const LOAD_SECTION_HEADING = "## Step 3 - load before you call";
/** The heading that starts the sandbox-authority lesson in the guidance file. */
export declare const SANDBOX_SECTION_HEADING = "## Sandbox permissions";
/** The one table row that teaches the loader. */
export declare const LOAD_TABLE_ROW_PREFIX = "| ops_read_files before it is loaded";
/** The opening words of the Step 1 prose that teaches SDK loading without the tool name. */
export declare const LOAD_PROSE_ANCHOR = "SDK loading";
/** Render the sandbox, loader and examples for the published tool surface. */
export declare function renderBatchingGuidance(text: string, surface: GuidanceSurface): string;
/** Scoped OPS rules: examples must be executable in this step, not just registered. */
export declare function opsRules(surface: GuidanceSurface, names: ReadonlySet<string>, canSelectRead: boolean): string;
/**
 * The text one category delivers.
 *
 * Each notice names one fix, because the teacher trajectory already carries the full
 * procedure: repeating it here would spend the same words on every turn. The plan
 * notice says only that the comment is missing, which is all that category asks for.
 * @param category - the category that earned the notice.
 * @param surface - what the scope publishes; only the bypass notice reads it, to name APIs
 *   the scope can actually reach.
 * @returns the model-facing text, without the plugin-context envelope.
 */
export declare function noticeText(category: BatchingCategory, surface: GuidanceSurface): string;
