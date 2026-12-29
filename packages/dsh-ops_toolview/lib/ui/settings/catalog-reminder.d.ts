import type { Translator } from './locales.js';
import type { RuntimeRemote } from '../../settings/runtime-contract.js';
declare module '@deepseek-ai/dsh-client-ui-slots/client' {
    interface SlotMap {
        'conversation.hero.options': {
            kind: 'list';
            scope: 'session';
        };
    }
}
interface Summary {
    blank: boolean;
    retainedBy: {
        mainView?: number;
    };
    projectionValues?: {
        agentPreset?: string;
    };
}
export interface SessionList {
    subscribe(listener: () => void): () => void;
    getSnapshot(): {
        byId: Record<string, Summary>;
    };
}
interface Props {
    sessionId: string;
    list: SessionList;
    api: RuntimeRemote;
    t: Translator;
}
export declare function CatalogReminder(props: Props): import("react").JSX.Element | null;
export {};
