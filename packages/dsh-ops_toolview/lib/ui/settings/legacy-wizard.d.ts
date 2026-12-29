import type { RuntimeRemote } from '../../settings/runtime-contract.js';
import type { Translator } from './locales.js';
/** The card itself: list routes, run one, report. */
export declare function LegacyWizard({ api, t, review }: {
    api: RuntimeRemote;
    t: Translator;
    review?: () => void;
}): import("react").JSX.Element;
