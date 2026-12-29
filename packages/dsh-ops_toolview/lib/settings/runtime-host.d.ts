import type { Context } from '../host/types.js';
import type { SubprocessRuntime } from '../host/types.js';
import { RuntimeActions } from './runtime-actions.js';
import type { RuntimeProcessRunner } from './runtime-actions.js';
import type { DefaultPresetResult } from './runtime-contract.js';
declare module '@deepseek-ai/cordis' {
    interface Context {
        opsSettings: RuntimeActions;
    }
}
export declare function runtimeProcessRunner(subprocess: Pick<SubprocessRuntime, 'spawn'>, env?: NodeJS.ProcessEnv): RuntimeProcessRunner;
export declare function mountRuntimeSettings(root: Context, options?: {
    owner?: Context;
    config?: () => unknown;
    applyDefaultPreset?: () => Promise<DefaultPresetResult>;
}): void;
