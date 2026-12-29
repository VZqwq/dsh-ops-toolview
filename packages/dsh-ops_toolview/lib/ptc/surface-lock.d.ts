/**
 * Agent-scope surface lock.
 *
 * The compact preset exposes its OPS baseline, delegation, skills, core tools and selected
 * host tools. Inherited file tools follow the same rule as any profile tool.
 *
 * Two properties matter for correctness:
 * - Only *inherited* names are restrictable. Tools registered in the agent's own
 *   layer (the PTC transport `run_code`) are exempt, and `restrict` refuses to
 *   name `run_code` at all, so the transport can never be locked out by mistake.
 * - A failed restriction must never take the row down: the lock degrades to "no
 *   lock" with one warning instead of throwing into apply.
 *
 * @module dsh-ops/ptc/surface-lock
 */
import type { Agent } from '../host/types.js';
export declare function hostToolKnown(tools: unknown, agent: Agent, name: string): boolean;
/** Live lock for one agent scope. */
export interface SurfaceLock {
    /** Re-read the registry and the keep list; installs, replaces or lifts the filter. */
    refresh(): void;
    /** Lift the filter and stop tracking. */
    dispose(): void;
}
/** One warning sink; the caller owns the logger and the message prefix. */
export type LockWarn = (message: string) => void;
/** One informational sink, called once per installed filter with the names it hid. */
export type LockReport = (hidden: readonly string[]) => void;
/**
 * Keep the compact preset's delegation tools visible.
 *
 * These are the host tools the compact preset deliberately retains (#1139). They
 * belong to the preset, not to the profile, so they must survive a lockdown that
 * only targets profile-level plugins. The list is explicit rather than derived:
 * the host exposes no mapping from preset rows to tool names, and guessing one is
 * how #1139 happened.
 */
export declare const LOCK_ALWAYS_VISIBLE: readonly string[];
/**
 * Official host tools mounted by the upstream core rows the compact preset keeps
 * (#1209, #1263): goal, todo, present, plan mode and user questions. The OPS JSON directory has no
 * replacement for them, so the lock must not hide them after those rows mount.
 */
export declare const LOCK_CORE_OFFICIAL_TOOLS: readonly string[];
/**
 * Mount a surface lock on one agent scope.
 *
 * `keep` is re-read on every refresh, so a selection that commits at a step boundary
 * reveals its tool on the next step and a withdrawn selection hides it again.
 *
 * @param agent - the agent whose scope is restricted.
 * @param keep - names that must stay visible, re-read on every refresh.
 * @param warn - receives a one-line reason when the lock cannot be installed.
 * @param report - receives the hidden names once per installed or replaced filter.
 * @returns the live lock; disposing it lifts the restriction.
 */
export declare function mountSurfaceLock(agent: Agent, keep: () => Iterable<string>, warn: LockWarn, report?: LockReport, directory?: () => boolean): SurfaceLock;
