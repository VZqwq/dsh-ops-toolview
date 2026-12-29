import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { LegacyWizard } from './legacy-wizard.js';
import { Maintenance } from './maintenance.js';
export function WizardCard({ api, t }) {
    const generation = useRef(0);
    const [legacy, setLegacy] = useState(false);
    const [target, setTarget] = useState();
    const [inventory, setInventory] = useState();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState();
    const [empty, setEmpty] = useState(false);
    useEffect(() => {
        setTarget(undefined);
        void refresh(false);
        return () => { generation.current++; };
    }, [api]);
    async function refresh(open) {
        const request = ++generation.current;
        setBusy(true);
        setError(undefined);
        setEmpty(false);
        try {
            const answer = await api.wizardTarget();
            if (request !== generation.current)
                return;
            if (!answer.ok)
                throw new Error(answer.error.message);
            if (!answer.value.revision || !answer.value.pending)
                throw new Error(t('wizardUnavailable'));
            setInventory(answer.value);
            if (!open)
                return;
            if (answer.value.pending.length)
                setTarget(answer.value);
            else
                setEmpty(true);
        }
        catch (reason) {
            if (request !== generation.current)
                return;
            setInventory(undefined);
            if (open)
                setError(reason instanceof Error ? reason.message : String(reason));
        }
        finally {
            if (request === generation.current)
                setBusy(false);
        }
    }
    const collected = inventory?.collected, last = inventory?.lastCheck, updated = inventory?.updates ?? 0;
    return _jsxs("section", { className: "ops-detail", "aria-label": t('wizardTitle'), children: [_jsxs("div", { className: "ops-status-card", children: [_jsx("h3", { className: "ops-detail-title", children: t('wizardTitle') }), _jsx("p", { className: "ops-field-hint", children: t('wizardHint') }), !target && collected && _jsxs("div", { className: "ops-catalog-review", children: [_jsxs("details", { children: [_jsxs("summary", { children: [t('catalogCollected'), " ", collected.length, " \u00B7 ", t('catalogNew'), " ", (inventory?.pending?.length ?? 0) - updated, " \u00B7 ", t('catalogUpdated'), " ", updated] }), _jsx("ul", { children: collected.map(name => _jsxs("li", { children: [name, inventory?.notListed?.includes(name) && ` · ${t('catalogNotListed')}`] }, name)) })] }), !inventory?.configured && !!collected.length && _jsx("div", { children: t('catalogInactive') }), last ? _jsxs("div", { children: [t('catalogLast'), " \u00B7 ", t('organizeOk'), " ", last.success, " \u00B7 ", t('organizeFailed'), " ", last.failed, " \u00B7 ", t('organizePending'), " ", last.unverified] })
                                : !!collected.length && _jsx("div", { children: t('catalogNoCheck') })] }), _jsx("button", { type: "button", className: "ops-small", disabled: busy || !!target, onClick: () => { void refresh(true); }, children: busy ? t('wizardBusy') : t('wizardRun') }), empty && _jsx("p", { className: "ops-note", role: "status", children: t('organizeEmpty') }), error && _jsx("p", { className: "ops-field-error", role: "status", children: error })] }), target && _jsx(Maintenance, { api: api, target: target, t: t, close: () => { setTarget(undefined); void refresh(false); } }), legacy ? _jsx(LegacyWizard, { api: api, t: t, review: () => { void refresh(true); } }) :
                _jsx("button", { type: "button", className: "ops-small", disabled: busy, onClick: () => setLegacy(true), children: t('legacyWizardTitle') })] });
}
