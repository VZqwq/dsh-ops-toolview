/** DSH 0.4 working-directory boundary. */
import path from 'node:path';
/**
 * Resolve the host's live directory service through the service lookup.
 *
 * A plugin that did not declare the directory injection (and a plain host
 * fixture) must still be able to resolve the authoritative cwd: `ctx.get`
 * binds the caller's scope while leaving injection to the mounting row. The
 * shell and file bridges therefore never depend on the caller's inject list.
 */
function directory(ctx) {
    const service = ctx.get('workingDirectory');
    if (service === undefined || service === null) {
        throw new Error('EXECUTOR_UNAVAILABLE: the DSH workingDirectory service is required.');
    }
    return service;
}
function absolute(cwd) {
    if (typeof cwd !== 'string' || cwd.includes('\0') || !path.isAbsolute(cwd)) {
        throw new Error('EXECUTOR_UNAVAILABLE: an authoritative absolute session cwd is required.');
    }
    return cwd;
}
export async function resolveSessionDirectory(ctx, agent, signal) {
    signal?.throwIfAborted();
    if (!agent)
        throw new Error('EXECUTOR_UNAVAILABLE: an authoritative agent is required.');
    const cwd = absolute(await directory(ctx).ensure(agent, signal));
    signal?.throwIfAborted();
    return { cwd, source: 'workingDirectory' };
}
export function currentSessionDirectory(ctx, session) {
    return absolute(directory(ctx).get(session));
}
