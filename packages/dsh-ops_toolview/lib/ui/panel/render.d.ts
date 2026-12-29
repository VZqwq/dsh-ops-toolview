/**
 * The shipped panel viewer template, read from `src/ui/panel/panel.html`.
 *
 * The template lives in `lib/` on purpose: `files` publishes `lib`, so the viewer
 * is available from the installed package with no build step and `npm run verify`
 * never renders it. It is read once and cached, and a read failure is the
 * caller's to report — never a reason to stop writing the JSON, which is the only
 * data source.
 *
 * The template keeps the packaged `lib/ui/panel/panel.html` path because the manifest
 * validator, the package closure and the panel tests name that shipped asset; the
 * implementation around it lives here with the rest of the panel.
 *
 * @module dsh-ops/panel/render
 */
/** The published viewer asset, resolved from this module rather than the cwd. */
export declare const PANEL_TEMPLATE_URL: URL;
/**
 * The viewer HTML: a static page that reads a JSON document and inlines none.
 * @returns {string} the template text.
 * @throws when the shipped asset cannot be read (packaging defect).
 */
export declare function renderPanelHtml(): string;
