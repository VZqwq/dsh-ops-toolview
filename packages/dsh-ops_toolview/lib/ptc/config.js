import path from 'node:path';
import { isHostToolName, MAX_ENTRIES } from './tool-index.js';
import { FILE_TOOLS, PTC_TOOLS, PTC_RESIDENT_TOOLS } from '../capabilities/registry.js';
export { PTC_RESIDENT_TOOLS } from '../capabilities/registry.js';
import { migrateRawNames } from '../settings/alias.js';
export const PTC_LOADABLE_TOOLS = [...FILE_TOOLS, ...PTC_TOOLS].filter(tool => !PTC_RESIDENT_TOOLS.includes(tool));
// parsePtcConfig always fills disclosurePolicy; a slice that omits the key keeps
// the legacy on-demand default. The builtin plan carries the parsed value since
// D3; the custom integration path passes the key through since D4 (#988).
export function parsePtcConfig(raw = {}) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw))
        throw new Error('PTC config must be an object');
    const input = raw;
    for (const key of Object.keys(input))
        if (!['binaryPath', 'required', 'allowedTools', 'alwaysLoaded', 'disclosurePolicy', 'toolIndexFile', 'pinnedHostTools'].includes(key))
            throw new Error('Unknown PTC config key: ' + key);
    if (input.binaryPath !== undefined && typeof input.binaryPath !== 'string')
        throw new Error('binaryPath must be a string');
    if (input.toolIndexFile !== undefined && (typeof input.toolIndexFile !== 'string' || input.toolIndexFile.trim() !== input.toolIndexFile || !input.toolIndexFile))
        throw new Error('toolIndexFile must be a non-empty relative path under the DSH home');
    if (typeof input.toolIndexFile === 'string' && (path.isAbsolute(input.toolIndexFile) || path.win32.isAbsolute(input.toolIndexFile) || /^[A-Za-z]:/.test(input.toolIndexFile) || input.toolIndexFile.split(/[\\/]/).includes('..')))
        throw new Error('toolIndexFile must stay under the DSH home');
    if (input.required !== undefined && typeof input.required !== 'boolean')
        throw new Error('required must be boolean');
    // The default 'on-demand' is the legacy path; 'full' is a distinct explicit
    // opt-in (#979 §4) — no upgrade, save or switch may pick it for the user.
    const policy = input.disclosurePolicy;
    if (policy !== undefined && (typeof policy !== 'string' || (policy !== 'on-demand' && policy !== 'full'))) {
        throw new Error('disclosurePolicy must be "on-demand" or "full"; got ' + (JSON.stringify(policy) ?? String(policy)) + ' (' + typeof policy + ')');
    }
    const names = (key, fallback) => {
        const value = input[key] ?? fallback;
        if (!Array.isArray(value))
            throw new Error(key + ' must be an array of raw API names');
        const migrated = migrateRawNames(value);
        for (const name of migrated)
            if (typeof name !== 'string' || !PTC_LOADABLE_TOOLS.includes(name))
                throw new Error(key + ' contains unsupported API: ' + String(name));
        return [...new Set(migrated)];
    };
    const pins = input.pinnedHostTools === undefined ? [] : input.pinnedHostTools;
    if (!Array.isArray(pins) || pins.length > MAX_ENTRIES || !pins.every(isHostToolName))
        throw new Error('pinnedHostTools must list up to 256 host tool names');
    if (pins.length && !input.toolIndexFile)
        throw new Error('pinnedHostTools requires an explicit toolIndexFile');
    return { binaryPath: input.binaryPath, required: input.required ?? false,
        ...(pins.length ? { pinnedHostTools: [...new Set(pins)] } : {}),
        allowedTools: names('allowedTools', PTC_LOADABLE_TOOLS), alwaysLoaded: names('alwaysLoaded', []),
        disclosurePolicy: policy === 'full' ? 'full' : 'on-demand', toolIndexFile: typeof input.toolIndexFile === 'string' ? input.toolIndexFile : undefined };
}
