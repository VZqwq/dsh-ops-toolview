export interface NativeShellRuntime {
    file: string;
    env: NodeJS.ProcessEnv;
}
export declare function isNiubashExecutable(file: string): boolean;
/** Mount-time selection: synchronous, read-only and content-free, so every mode may ask. */
export declare function selectNiubash(file: string): string;
/**
 * Trigger a non-blocking background extraction of the bundled Niubash archive on Windows x64.
 * Runs in a detached (unref'd) worker thread so plugin mount never blocks the DSH event loop,
 * and shares the in-flight lock with {@link prepareNiubash} so an early command seamlessly waits.
 */
export declare function warmupBundledNiubash(bundleRoot?: string): Promise<void> | undefined;
/** Command-time runtime for a selected payload. Host workspace labeling must never reach an
 * executable through the workspace or a junction into it, so the installation tree is checked
 * first. Full access runs without confinement and keeps the account's own authority over every
 * path (#870); the refusal guards exactly the confined modes that label and gate the workspace.
 * Pre-unpacked trees run directly in place; bundled compressed archives extract once offline into
 * `<DSH_HOME>/dsh-ops/shells/niubash` using hardlinks.
 */
export declare function prepareNiubash(selected: string, inheritedPath: string | undefined, signal: AbortSignal, { workspaceRoot, mode }?: {
    workspaceRoot?: string;
    mode?: 'read-only' | 'workspace-write' | 'danger-full-access';
}): Promise<NativeShellRuntime>;
/** The one installation-tree candidate: the payload shipped inside the plugin package. */
export declare function niubashCandidates(bundleRoot: string): {
    file: string;
    source: string;
}[];
