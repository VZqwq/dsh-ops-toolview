/**
 * Lightweight DSH 0.4 tool-registry spelling adapter.
 *
 * Scope: DSH 0.4.0 release candidates (rc.1 through rc.5) across one patch line.
 * The rc line exposed the scope-aware registration lookup under more than one
 * member spelling while keeping the same `(name, scope) -> definition` contract.
 * This module only resolves that spelling; it owns no registry behavior.
 *
 * It is deliberately NOT a place for heavy interfaces or behavioral rewrites.
 * Admission, inclusion, masking, publication, fallback execution and any changed
 * lookup semantics belong to the host boundary or product modules; do not extend
 * this adapter into a compatibility framework.
 *
 * @module dsh-ops/adapter/dsh/registration
 */
/** Resolve the registration reader published by the running 0.4 rc host. */
export function registrationReader(tools) {
    if (tools === null || tools === undefined)
        return undefined;
    const read = typeof tools.getRegistration === 'function' ? tools.getRegistration
        : typeof tools.registered === 'function' ? tools.registered
            : undefined;
    if (read === undefined)
        return undefined;
    return (name, scope) => read.call(tools, name, scope);
}
/** Read one registration with the rc host's published spelling. */
export function registrationOf(tools, name, scope) {
    return registrationReader(tools)?.(name, scope);
}
