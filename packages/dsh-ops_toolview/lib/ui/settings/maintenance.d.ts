import type { RuntimeRemote } from '../../settings/runtime-contract.js';
import type { WizardTarget } from '../../settings/wizard-contract.js';
import type { Translator } from './locales.js';
interface Props {
    api: RuntimeRemote;
    target: WizardTarget;
    t: Translator;
    close(): void;
}
export declare function BatchSummary({ target, t }: Pick<Props, 'target' | 't'>): import("react").JSX.Element | null;
export declare function Maintenance({ api, target, t, close }: Props): import("react").JSX.Element;
export {};
