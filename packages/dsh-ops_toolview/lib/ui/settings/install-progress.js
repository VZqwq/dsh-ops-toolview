import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
/** No byte estimate until the CLI has actually written the pinned archive. */
export function DownloadProgress({ api, id, t }) {
    const [sample, setSample] = useState(null);
    useEffect(() => {
        let stale = false, timer;
        async function poll() {
            try {
                const answer = await api.installProgress(id);
                if (stale)
                    return;
                if (!answer.ok) {
                    setSample(undefined);
                    return;
                }
                setSample(answer.value);
                timer = setTimeout(poll, 500);
            }
            catch {
                if (!stale)
                    setSample(undefined);
            }
        }
        void poll();
        return () => { stale = true; clearTimeout(timer); };
    }, [api, id]);
    return _jsxs("label", { className: "ops-note", children: [sample ? t('archiveProgress', { bytes: sample.bytes, total: sample.total }) : t(sample === null ? 'archiveWaiting' : 'archiveUnavailable'), _jsx("progress", { value: sample?.bytes, max: sample?.total })] });
}
/** Reuse the Host's owner-only launch route; no new open-path remote or shell. */
export function ManualInstall({ home, t }) {
    const [opening, setOpening] = useState(false), [failed, setFailed] = useState(false);
    async function open() {
        setOpening(true);
        setFailed(false);
        try {
            const response = await fetch('open-in-app/open', {
                method: 'POST', mode: 'same-origin', redirect: 'error', headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ app: 'explorer', path: home }),
            });
            if (!response.ok || (await response.json()).ok !== true)
                setFailed(true);
        }
        catch {
            setFailed(true);
        }
        finally {
            setOpening(false);
        }
    }
    return _jsxs("details", { className: "ops-catalog-review", children: [_jsx("summary", { children: t('manualInstall') }), _jsx("p", { children: t('manualSteps') }), _jsx("code", { children: home }), _jsx("button", { type: "button", className: "ops-link ops-row-action", disabled: opening, onClick: () => void open(), children: t('openHome') }), failed && _jsx("p", { className: "ops-note", role: "status", children: t('openHomeFailed') }), _jsx("p", { children: _jsx("code", { children: "dsh-ops bash-runtime install" }) })] });
}
