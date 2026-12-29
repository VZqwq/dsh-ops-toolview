export function resolveSessionPolicy(ctx, session) {
    return ctx.sandboxPolicy.resolve({ session });
}
export function registerWritableRoot(ctx, session, directory) {
    return ctx.sandboxPolicy.registerWritableRoot(session, directory);
}
