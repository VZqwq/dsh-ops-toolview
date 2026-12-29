import type { ModeId } from './types.js';
export { NATIVE_RESIDENT_RAW } from '../capabilities/profiles.js';
/** One mode's publication and replacement policy. */
export interface ModePlan {
    /** Publish the resident native file tools for matching Agents. */
    nativeFiles: boolean;
    /** Publish the independent OPS Bash tool when the row is on. */
    shell: boolean;
    /** Publish Bash on POSIX as well as Windows. */
    shellOnPosix: boolean;
    /** Replace the official Windows shell while Bash is visible. */
    hidePwsh: boolean;
    /** Publish the PTC SDK APIs for matching Agents. */
    ptc: boolean;
    /** Publish the JSON tool directory instead of the typed SDK loader. */
    directory: boolean;
    /** The replacement controller hides replaced official tools (otherwise the surface lock owns hiding). */
    replacementsController: boolean;
    /** Accept and publish baseline resident file tools. */
    residentTools: boolean;
    /** Deliver batching guidance unless the row explicitly turns it off. */
    defaultBatchingGuidance: boolean;
    /** The settings surface this mode exposes. */
    settings: 'directory' | 'minimal' | 'enhanced';
    /** The mode's routing section suffix; null publishes no routing text. */
    section: string | null;
}
/** Everything one mode publishes; consumers read this instead of branching on ids. */
export declare const MODE_PLANS: Readonly<Record<ModeId, ModePlan>>;
/**
 * The resident native capability names of one mode.
 * @param mode - the mode to read.
 * @returns public OPS names, or an empty list when the mode publishes no native file tools.
 */
export declare function residentTools(mode: ModeId): readonly string[];
