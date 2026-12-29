import { parseWizardChoice } from './wizard-contract.js';
export function parseMaintenance(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        throw new Error('Expected a maintenance request');
    const { route, draft, revision, retry } = value;
    if (Object.keys(value).some(key => !['route', 'draft', 'revision', 'retry'].includes(key))
        || typeof draft !== 'string' || !draft.trim() || draft.length > 2048
        || typeof revision !== 'string' || !/^[a-f0-9]{64}$/u.test(revision)
        || (retry !== undefined && (!Array.isArray(retry) || !retry.length || retry.length > 256
            || retry.some(name => typeof name !== 'string' || name.length > 64))))
        throw new Error('Invalid maintenance request');
    return { route: parseWizardChoice(route), draft, revision, ...(retry ? { retry } : {}) };
}
