import type { RuntimeRemote } from '../../settings/runtime-contract.js';
import type { Translator } from './locales.js';
/** No byte estimate until the CLI has actually written the pinned archive. */
export declare function DownloadProgress({ api, id, t }: {
    api: RuntimeRemote;
    id: string;
    t: Translator;
}): import("react").JSX.Element;
/** Reuse the Host's owner-only launch route; no new open-path remote or shell. */
export declare function ManualInstall({ home, t }: {
    home: string;
    t: Translator;
}): import("react").JSX.Element;
