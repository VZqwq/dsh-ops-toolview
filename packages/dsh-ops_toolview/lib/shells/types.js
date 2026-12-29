/** Private hand-off of the invocation the host projection already validated for this call. */
export const VALIDATED_BASH_INVOCATION = Symbol('dsh-ops.validatedBashInvocation');
export function errorMessage(error) {
    return String(typeof error === 'object' && error !== null && 'message' in error ? error.message ?? error : error);
}
