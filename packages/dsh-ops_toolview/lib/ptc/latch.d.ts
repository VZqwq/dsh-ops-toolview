/**
 * Per-turn latch over the three batching categories.
 *
 * One notice per category, re-armed by a compliant program: the latch remembers
 * what the model was already told this turn without serializing per-agent state.
 */
import type { Agent } from '../host/types.js';
import { type GuidanceSurface } from './teaching.js';
/** The three independently latched categories. */
export type BatchingCategory = 'plan' | 'bypass' | 'shape';
/** Delivery priority when one program breaks several categories at once. */
export declare const CATEGORY_PRIORITY: readonly BatchingCategory[];
/** One notice to deliver, attributed to the category that earned it. */
export interface ProgramNotice {
    readonly category: BatchingCategory;
    /** Host turn the notice belongs to; 0 until the host reported one. */
    readonly turn: number;
    readonly text: string;
}
/** Per-agent latch over the three categories. */
export interface ProgramLatch {
    /** Start a host turn: every category re-arms. Repeating the same turn is a no-op. */
    noteTurn(agent: Agent, turn: number): void;
    /** Record one program and return the notice it earns, if any. */
    observe(agent: Agent, code: unknown): ProgramNotice | undefined;
    /** Whether a category may still deliver in this turn. */
    isArmed(agent: Agent, category: BatchingCategory): boolean;
    /** Deliveries so far this turn, for the optional telemetry line. */
    stats(agent: Agent): {
        turn: number;
        plan: number;
        bypass: number;
        shape: number;
        total: number;
    };
    /** Drop all state for one agent. */
    forget(agent: Agent): void;
}
/**
 * Create the per-agent latch used by the root `run_code` trigger.
 *
 * Compliance re-arms its own category, so a model that fixes a category and then
 * regresses earns a fresh notice instead of staying silent for the rest of the turn.
 * There is deliberately no per-turn cap: the cost of an extra short notice is bounded
 * by the notice text, while a missed correction lasts the rest of the turn.
 * @returns the latch; state is keyed by agent identity and never serialized.
 */
export declare function createProgramLatch(surfaceOf: (agent: Agent) => GuidanceSurface, scoped?: boolean): ProgramLatch;
