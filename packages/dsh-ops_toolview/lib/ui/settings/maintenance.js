import { jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
export function BatchSummary({ target, t }) {
    const total = target.pending?.length ?? 0, updated = target.updates ?? 0;
    const groups = target.sources ?? [];
    const capacity = target.capacity;
    if (!total)
        return null;
    return _jsxs("div", { children: [_jsxs("div", { children: [t('catalogNew'), " ", total - updated, " \u00B7 ", t('catalogUpdated'), " ", updated, " \u00B7 ", t('catalogBatch'), " ", target.batchSize ?? total] }), capacity && _jsxs("div", { children: [t('catalogCapacity'), " ", capacity.used, "/", capacity.limit, " \u00B7 ", t('catalogAvailable'), " ", capacity.available, capacity.overflow > 0 && _jsxs("div", { children: [t('catalogOverflow'), " ", capacity.overflow, " \u00B7 ", t('catalogFreeSpace')] })] }), _jsxs("div", { children: [groups.slice(0, 5).map(g => `${g.source}${g.inferred ? ' (' + t('catalogGuess') + ')' : ''} × ${g.count}`).join(' · '), groups.length > 5 && ` … +${groups.length - 5}`] })] });
}
export function Maintenance({ api, target, t, close }) {
    const [draft, setDraft] = useState(t('organizeDraft'));
    const [models, setModels] = useState([]);
    const [key, setKey] = useState('');
    const [busy, setBusy] = useState(false);
    const [report, setReport] = useState();
    const [error, setError] = useState();
    const [current, setCurrent] = useState(target);
    const revision = current?.revision;
    const active = useRef(null);
    useEffect(() => {
        if (target.batchSize === 0)
            return;
        let stale = false;
        void api.wizardModels().then(reply => {
            if (stale)
                return;
            if (!reply.ok)
                return setError(reply.error.message);
            const { models, selected } = reply.value;
            setModels(models);
            setKey(models.find(m => m.key === selected)?.key ?? models[0]?.key ?? '');
            if (!models.length)
                setError(t('organizeNoModel'));
        }).catch(err => { if (!stale)
            setError(String(err)); });
        return () => { stale = true; active.current?.abort(); };
    }, [api, target.batchSize]);
    async function send(retry) {
        const model = models.find(m => m.key === key);
        if (!model || !revision || active.current || !draft.trim() || (!retry && current.batchSize === 0))
            return;
        const controller = new AbortController();
        active.current = controller;
        setBusy(true);
        setError(undefined);
        try {
            const route = { provider: model.provider, model: model.model };
            const answer = await api.maintain({ route, draft, revision, ...(retry ? { retry } : {}) }, controller.signal);
            if (!answer.ok)
                throw new Error(answer.error.message);
            setReport(answer.value);
            setCurrent(undefined);
            const next = await api.wizardTarget();
            if (!next.ok)
                throw new Error(next.error.message);
            setCurrent(next.value);
        }
        catch (err) {
            setError(String(err));
        }
        finally {
            active.current = null;
            setBusy(false);
        }
    }
    const disabled = busy || !revision || !key || !draft.trim();
    const remaining = current?.pending?.length ?? report?.remaining;
    const blocked = current?.batchSize === 0 && !report?.failed.length;
    return _jsxs("section", { className: "ops-settings", "aria-busy": busy, children: [_jsx("strong", { children: t('organizeTitle') }), current && !report?.failed.length && _jsx(BatchSummary, { t: t, target: current }), !blocked && _jsxs(_Fragment, { children: [_jsx("div", { children: t('organizeNotice') }), _jsx("select", { "aria-label": t('organizeModel'), className: "ops-input", value: key, disabled: busy, onChange: e => setKey(e.currentTarget.value), children: models.map(m => _jsx("option", { value: m.key, children: m.label }, m.key)) }), _jsx("textarea", { "aria-label": t('organizeDraft'), rows: 4, value: draft, maxLength: 2048, disabled: busy, onChange: e => setDraft(e.currentTarget.value) })] }), busy && _jsx("div", { role: "status", children: t('organizeBusy') }), error && _jsx("div", { role: "alert", children: error }), report && _jsxs("div", { role: "status", children: [_jsx("strong", { children: report.saved ? t('organizeSaved') : t('organizeResult') }), _jsxs("div", { children: [t('organizeOk'), " ", report.success.length, " \u00B7 ", t('organizeFailed'), " ", report.failed.length, " \u00B7 ", t('organizePending'), " ", report.unverified.length] }), _jsxs("div", { children: [t('organizeRemaining'), " ", remaining] }), report.problem && _jsx("p", { role: "alert", children: report.problem }), !!report.failed.length && _jsx("div", { children: t('organizeQuestion') })] }), _jsxs("footer", { children: [_jsx("button", { type: "button", className: "ops-small", onClick: close, children: t('organizeClose') }), !!report?.failed.length && _jsx("button", { type: "button", className: "ops-primary", disabled: disabled, onClick: () => void send(report.failed), children: t('organizeRetry') }), (!report || (!!remaining && !report.failed.length)) && _jsx("button", { type: "button", className: "ops-primary", disabled: disabled || blocked, onClick: () => void send(), children: t(report ? 'organizeNext' : 'organizeSend') })] })] });
}
