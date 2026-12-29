/** A program shorter than this is treated as single-step unless it is structured. */
export declare const THIN_CODE_CHARS = 800;
/** The directive every program opens with: its declared operation list. */
export declare const PLAN_DIRECTIVE = "// plan:";
/** One dispatch site: dot access or bracket access on `tools`. */
export declare const DISPATCH: RegExp;
/** Features observable in the program text alone. */
export interface ProgramShape {
    /** Whether the first physical line carries a nonempty plan comment. */
    readonly hasFirstLinePlan: boolean;
    /** Operations the plan line declares; 0 when there is no plan line. */
    readonly declaredOperations: number;
    /** Static dispatch sites; a loop or map counts one, not its runtime fan-out. */
    readonly dispatchSites: number;
    readonly hasBatchingStructure: boolean;
    readonly hasBranching: boolean;
    readonly isWaiting: boolean;
    /** File work routed through the shell or raw Node IO instead of the OPS APIs. */
    readonly bypassesFileTools: boolean;
    readonly chars: number;
}
/**
 * Read the operations a program declared on its first line.
 * @param code - the `run_code` program text.
 * @returns the declared entries; empty when the first line carries no plan comment.
 */
export declare function parsePlan(code: unknown): string[];
/**
 * Read the static shape of one program.
 * @param code - the `run_code` program text, or anything that is not a string.
 * @returns the observable features; an absent program has zero of each.
 */
export declare function analyzeProgram(code: unknown): ProgramShape;
/** Which of the three tracked categories one program breaks. */
export interface ProgramViolations {
    /** The first line declares no operations. */
    readonly plan: boolean;
    /** File work bypassed the OPS APIs. */
    readonly bypass: boolean;
    /** The program spent a round trip on one operation it could have batched. */
    readonly shape: boolean;
}
/**
 * Classify one program into the three independently latched categories.
 *
 * They are kept separate on purpose: a write window or a single verdict would let
 * one category mask another, and the notice for each one names a different fix.
 * @param shape - the parsed shape of the program.
 * @returns whether each category was violated.
 */
export declare function violationsOf(shape: ProgramShape): ProgramViolations;
