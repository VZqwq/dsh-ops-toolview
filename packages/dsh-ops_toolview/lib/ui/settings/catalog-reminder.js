import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Maintenance, BatchSummary } from './maintenance.js';
export function CatalogReminder(props) {
    const { list, sessionId } = props;
    const active = useSyncExternalStore(listener => list.subscribe(listener), () => {
        const row = list.getSnapshot().byId[sessionId];
        return row?.blank && (row.retainedBy.mainView ?? 0) > 0 && row.projectionValues?.agentPreset === 'ops-ptc';
    });
    const [opening, setOpening] = useState(0);
    // New Session may retain the same blank before releasing its old main reference.
    // Observe that transition even when React batches the two notifications.
    useEffect(() => {
        const count = () => list.getSnapshot().byId[sessionId]?.retainedBy.mainView ?? 0;
        let previous = count();
        return list.subscribe(() => {
            const next = count();
            if (next > previous)
                setOpening(n => n + 1);
            previous = next;
        });
    }, [list, sessionId]);
    return active ? _jsx(Reminder, { ...props }, sessionId + ':' + opening) : null;
}
function Reminder({ api, t }) {
    const [target, setTarget] = useState();
    const [opened, setOpened] = useState(false);
    const dialog = useRef(null);
    useEffect(() => {
        let stale = false;
        const show = () => {
            if (stale || document.hidden)
                return;
            document.removeEventListener('visibilitychange', show);
            dialog.current?.showModal();
        };
        void api.wizardTarget().then(result => {
            if (stale || !result.ok || !result.value.pending?.length || !result.value.revision)
                return;
            setTarget(result.value);
            if (document.hidden)
                document.addEventListener('visibilitychange', show);
            else
                show();
        }).catch(() => { });
        return () => { stale = true; document.removeEventListener('visibilitychange', show); };
    }, [api]);
    function dismiss() {
        setOpened(false);
        dialog.current?.close();
    }
    return _jsx("dialog", { ref: dialog, className: "ops-reminder", "aria-label": t('reminderTitle'), onCancel: dismiss, children: opened && target ? _jsx(Maintenance, { api: api, t: t, target: target, close: dismiss }) : _jsxs(_Fragment, { children: [_jsx("strong", { children: t('reminderTitle') }), target && _jsx(BatchSummary, { t: t, target: target }), _jsx("p", { children: t('reminderHint') }), _jsxs("footer", { children: [_jsx("button", { type: "button", className: "ops-small", onClick: dismiss, children: t('reminderLater') }), _jsx("button", { type: "button", className: "ops-primary", disabled: !target, onClick: () => setOpened(true), children: t('reminderOpen') })] })] }) });
}
