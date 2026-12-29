import { jsxs as _jsxs, Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
/**
 * The catalog wizard card.
 *
 * The server owns the proposed document. The card reviews the diff and sends only
 * a one-use preview ID and the operator's decision.
 *
 * @module dsh-ops/client/legacy-wizard
 */
import { useCallback, useEffect, useRef, useState } from 'react';
/** One sentence per outcome; a failure keeps the host's own words. */
function resultText(value, t) {
    if (value.status === 'written')
        return `${t('wizardWritten')} ${value.file ?? ''}`.trim();
    if (value.status === 'unchanged')
        return t('wizardUnchanged');
    if (value.status === 'cancelled')
        return t('wizardCancelled');
    if (value.answerProblem)
        return t({ budget: 'wizardBudget', empty: 'wizardEmpty', format: 'wizardFormat', batch: 'wizardBatch' }[value.answerProblem]);
    return `${t('wizardFailed')} ${value.message}`;
}
function ToolLine({ item }) {
    return _jsxs(_Fragment, { children: [_jsxs("code", { children: [item.id, " \u2192 ", item.kind === 'host' ? item.target : item.executor] }), " \u00B7 ", item.name, " \u2014 ", item.description] });
}
function CatalogReview({ preview, busy, decide, t }) {
    const [replace, setReplace] = useState(false);
    const { added, changed, omitted } = preview;
    const count = (items) => ({ count: String(items.length) });
    return _jsxs("div", { className: "ops-catalog-review", children: [_jsx("p", { className: "ops-note", role: "status", children: t('wizardReview') }), added.length > 0 && _jsxs("details", { open: added.length <= 5, children: [_jsx("summary", { children: t('wizardAdded', count(added)) }), _jsx("ul", { children: added.map(item => _jsx("li", { children: _jsx(ToolLine, { item: item }) }, item.id)) })] }), changed.length > 0 && _jsxs("details", { children: [_jsx("summary", { children: t('wizardChanged', count(changed)) }), _jsx("ul", { children: changed.map(({ before, after }) => _jsxs("li", { children: [_jsxs("div", { children: [t('wizardBefore'), " \u00B7 ", _jsx(ToolLine, { item: before })] }), _jsxs("div", { children: [t('wizardAfter'), " \u00B7 ", _jsx(ToolLine, { item: after })] })] }, before.id)) })] }), omitted.length > 0 && _jsxs("details", { open: true, children: [_jsx("summary", { children: t('wizardOmitted', count(omitted)) }), _jsx("ul", { children: omitted.map(item => _jsx("li", { children: _jsx(ToolLine, { item: item }) }, item.id)) })] }), (changed.length > 0 || omitted.length > 0) && _jsxs("label", { className: "ops-choice", children: [_jsx("input", { type: "checkbox", disabled: busy, checked: replace, onChange: event => setReplace(event.target.checked) }), t('wizardConfirm', count(omitted))] }), _jsxs("div", { className: "ops-actions", children: [_jsx("button", { type: "button", className: "ops-primary", disabled: busy, onClick: () => decide(replace ? 'replace' : 'merge'), children: t(replace ? 'wizardReplace' : added.length ? 'wizardMerge' : 'wizardKeep') }), _jsx("button", { type: "button", className: "ops-small", disabled: busy, onClick: () => decide('cancel'), children: t('wizardCancel') })] })] });
}
/** The card itself: list routes, run one, report. */
export function LegacyWizard({ api, t, review }) {
    // A run outlives the card whenever the page is left mid-call; a state write after the
    // unmount is at best wasted and at worst a React warning, so every write checks first.
    const mounted = useRef(true);
    useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
    const [preview, setPreview] = useState();
    const [discarded, setDiscarded] = useState([]);
    const [catalog, setCatalog] = useState();
    const [choice, setChoice] = useState('');
    const [busy, setBusy] = useState(false);
    const [note, setNote] = useState();
    // One read of the host's state, reused by the mount and by every finished run: after a
    // run the row may have been configured for the first time, so the snapshot the card
    // renders must come from the host again rather than from its own optimism.
    const load = useCallback(async (live) => {
        try {
            const answer = await api.wizardModels();
            if (!live())
                return;
            if (!answer.ok) {
                setNote({ ok: false, text: answer.error.message });
                return;
            }
            setCatalog(answer.value);
            const { models, selected } = answer.value;
            setChoice(current => [current, selected].find(key => models.some(item => item.key === key)) ?? models[0]?.key ?? '');
        }
        catch (error) {
            if (live())
                setNote({ ok: false, text: error instanceof Error ? error.message : String(error) });
        }
    }, [api]);
    useEffect(() => {
        let live = true;
        void load(() => live);
        return () => { live = false; };
    }, [load]);
    const run = async (decision) => {
        if (busy || (!decision && preview))
            return;
        const model = catalog?.models.find(entry => entry.key === choice);
        const perform = decision ? () => api.wizardApply(decision)
            : model && (() => api.wizardRun({ provider: model.provider, model: model.model }));
        if (!perform)
            return;
        setBusy(true);
        setNote(undefined);
        setDiscarded([]);
        try {
            const answer = await perform();
            if (!mounted.current)
                return;
            if (decision)
                setPreview(undefined);
            if (!answer.ok) {
                setNote({ ok: false, text: answer.error.message });
                return;
            }
            const value = answer.value;
            if (value.answerProblem === 'batch') {
                setNote({ ok: true, text: t('wizardBatch') });
                review?.();
                return;
            }
            setPreview(value.preview);
            setDiscarded(value.discarded ?? []);
            if (value.status === 'preview')
                return;
            const refused = value.discarded?.length ?? 0;
            setNote({
                ok: value.status === 'written' || value.status === 'unchanged' || value.status === 'cancelled',
                text: [resultText(value, t), value.backup && t('wizardBackup', { file: value.backup }),
                    refused ? t('wizardDiscarded', { count: String(refused) }) : ''].filter(Boolean).join(' · '),
            });
            if (value.status !== 'cancelled')
                void load(() => mounted.current);
        }
        catch (error) {
            if (mounted.current && decision)
                setPreview(undefined);
            if (mounted.current)
                setNote({ ok: false, text: error instanceof Error ? error.message : String(error) });
        }
        finally {
            if (mounted.current)
                setBusy(false);
        }
    };
    const models = catalog?.models ?? [];
    return _jsx("section", { className: "ops-detail", "aria-label": t('legacyWizardTitle'), children: _jsxs("div", { className: "ops-status-card", children: [_jsxs("div", { className: "ops-detail-head", children: [_jsx("h3", { className: "ops-detail-title", children: t('legacyWizardTitle') }), catalog?.target !== undefined && _jsx("span", { className: "ops-detail-metric", children: catalog.target })] }), _jsx("p", { className: "ops-field-hint", children: t('legacyWizardHint') }), catalog?.problem !== undefined && _jsx("p", { className: "ops-field-error", role: "status", children: catalog.problem }), catalog !== undefined && catalog.problem === undefined && catalog.target === undefined
                    && _jsx("p", { className: "ops-note", children: t('wizardTargetUnset') }), _jsxs("label", { className: "ops-field", children: [_jsx("span", { className: "ops-field-label", children: t('wizardModel') }), _jsxs("select", { className: "ops-input", "aria-label": t('wizardModel'), value: choice, disabled: busy || !!preview || models.length === 0, onChange: event => setChoice(event.target.value), children: [models.length === 0 && _jsx("option", { value: "", children: t('wizardNoModels') }), models.map(model => _jsx("option", { value: model.key, children: model.label }, model.key))] })] }), catalog?.note !== undefined && _jsx("p", { className: "ops-field-hint", children: catalog.note }), discarded.length > 0 && _jsxs("details", { className: "ops-catalog-review", children: [_jsx("summary", { children: t('wizardRefusals', { count: String(discarded.length) }) }), _jsx("ul", { children: discarded.map(({ id, reason }, index) => _jsxs("li", { children: [_jsx("code", { children: id }), " \u00B7 ", reason] }, index)) })] }), preview ? _jsx(CatalogReview, { preview: preview, busy: busy, t: t, decide: mode => { void run({ id: preview.id, mode }); } }, preview.id) : _jsx("div", { className: "ops-actions", children: _jsx("button", { type: "button", className: "ops-small", disabled: busy || choice === '' || catalog?.problem !== undefined, onClick: () => { void run(); }, children: busy ? t('legacyWizardBusy') : t('legacyWizardRun') }) }), note !== undefined && _jsx("p", { className: note.ok ? 'ops-note' : 'ops-field-error', role: "status", children: note.text })] }) });
}
