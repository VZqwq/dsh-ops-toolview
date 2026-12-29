/**
 * The `ops_bash` tool definition, its rendered result shape, and the canonical
 * output contract it registers.
 *
 * The definition is authored through the host boundary's `defineTool` (no direct
 * `@deepseek-ai/*` import, at load time or later) and is registered through the
 * caller's own `ctx.tools.register`, never by rewriting the shared registry. Its
 * one host dependency, the subprocess service, is read with `ctx.get('subprocess')`:
 * reaching a host service through `ctx.get` needs no import, and it buys the
 * harness's real credential scrub and process governance instead of a
 * hand-rolled spawn.
 *
 * @module dsh-ops/shells/tool
 */
import type { JsonSchemaNode } from '../host/types.js';
import type { ShellResult, SettledShellResult, ShellExecutorOptions, ShellExecutionSpec, LegacyShellDefinition } from './types.js';
/**
 * Compose the model-facing text for one settled run.
 *
 * The shape matches the host's own bash tool
 * (`packages/shell/tool-bash/src/render.ts`): the body is stdout, then a marked
 * stderr section, then interruption markers, with `[exit code: N]` last so a
 * reader can anchor on it. A non-zero exit is reported rather than raised; only
 * an infrastructure failure (a spawn failure) rejects the call.
 * @param {object} value - the canonical result value.
 * @returns {string} the rendered text.
 */
export declare function renderBashResult(value: ShellResult): string;
/**
 * The canonical output contract of `ops_bash`, as the compiled JSON Schema the
 * host enforces on this tool.
 *
 * Exported beside the definition so a test can validate a wrapped value against
 * the very schema the registry enforces (#235): a refusal folded into a value
 * that does not satisfy it is what the host reports as "returned invalid
 * output".
 */
export declare const BASH_OUTPUT_SCHEMA: JsonSchemaNode;
/**
 * Stamp one settled result with its one-word outcome, so ops_bash shares the
 * `status` field the file tools use (#44). Only a clean zero exit is
 * `completed`; any error, restriction, signal, cancellation or timeout is `failed`.
 * @param {import('./types.js').ShellResult} value - the canonical result value, without `status`.
 * @returns {import('./types.js').SettledShellResult} the same value with `status` (re)computed.
 */
export declare function withBashStatus(value: ShellResult): SettledShellResult;
/**
 * The model-facing description of the bash rung.
 *
 * It states the rung's position in the ladder and the recovery step on failure,
 * so the model fixes the command instead of switching shells — the same contract
 * `lib/policy.js` renders into the prompt.
 * @returns {string} the description.
 */
export declare function bashToolDescription(): string;
/**
 * Validate and read the arguments of one `ops_bash` call.
 *
 * The definition is built through the DSH 0.3.0 `defineTool` pipeline, whose
 * generated `execute` validates model arguments against the declared schema
 * before the body runs. This checker remains the message-bearing layer for the
 * one-of `command`/`script_path` rule the schema cannot express and for the
 * platform-neutral diagnoses the tool has always returned.
 * @param {Record<string, unknown>} args - the model arguments.
 * @returns {import('./types.js').ShellExecutionSpec} the validated invocation.
 * @throws {BashArgumentError} when the arguments cannot run.
 */
export declare function resolveBashInvocation(args: Record<string, unknown>): ShellExecutionSpec;
/**
 * One `ops_bash` tool definition, bound to the resolved bash executable.
 *
 * The definition is built through the DSH 0.3.0 `defineTool` pipeline, so the
 * model-facing parameters and output schema are compiled by the host from the
 * one authored description and the host validates every call before the body
 * runs. It is registered through the caller's own `ctx.tools.register`, never
 * by rewriting the shared registry; its subprocess dependency is read with
 * `ctx.get('subprocess')`.
 * @param {import('./types.js').ShellExecutorOptions} options - the typed host executor inputs.
 * @returns {import('./types.js').LegacyShellDefinition} the host-pipeline definition with its invocation helpers.
 */
export declare function bashToolDefinition({ file, source, subprocess, prepareArgv, env, projectResult }: ShellExecutorOptions): LegacyShellDefinition;
