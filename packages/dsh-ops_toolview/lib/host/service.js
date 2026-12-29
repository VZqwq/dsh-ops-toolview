/** Narrow DSH 0.4 host-service lookup and module helpers. */
import { homedir } from 'node:os';
import path from 'node:path';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export { resolveSessionDirectory, currentSessionDirectory } from './workdir.js';
export function service(ctx, name) {
    try {
        const value = ctx.get(name);
        return value === undefined || value === null ? undefined : value;
    }
    catch {
        return undefined;
    }
}
/** The Cordis 4.2 root symbol is the only supported root lookup. */
export function rootOf(ctx) {
    try {
        const root = ctx[Symbol.for('cordis.root')];
        return typeof root === 'object' && root !== null ? root : ctx;
    }
    catch {
        return ctx;
    }
}
export function hostEntry(entry = process.argv[1]) {
    return entry !== undefined && path.isAbsolute(entry) ? entry : undefined;
}
export function profileLayer() {
    return path.join(process.env.DSH_HOME ?? path.join(homedir(), '.dsh'), 'profiles');
}
export function hostEntryAnchor(entry = hostEntry()) {
    if (entry === undefined)
        return undefined;
    try {
        return realpathSync.native(entry);
    }
    catch {
        return undefined;
    }
}
export function sameModule(a, b) {
    if (a === undefined || b === undefined)
        return false;
    if (a === b)
        return true;
    try {
        return realpathSync.native(fileURLToPath(a)) === realpathSync.native(fileURLToPath(b));
    }
    catch {
        return false;
    }
}
export function loadScopes() {
    return import('@deepseek-ai/dsh-scope');
}
export async function loadUserMessage() {
    const llm = await import('@deepseek-ai/dsh-llm');
    return llm.createUserMessage;
}
