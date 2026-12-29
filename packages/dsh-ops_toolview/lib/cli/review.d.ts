export interface CommandResult {
    code: number | null;
    stdout: string;
    stderr: string;
}
export interface CommandOptions {
    cwd?: string;
    env?: NodeJS.ProcessEnv;
    signal?: AbortSignal;
}
export type Runner = (file: string, args: string[], options?: CommandOptions) => Promise<CommandResult>;
export declare const runCommand: Runner;
/** Drop inherited Git command/config overrides while retaining executable lookup. */
export declare function isolatedGitEnv(emptyConfig: string): NodeJS.ProcessEnv;
export interface MergeProbe {
    status: 'clean' | 'conflicts' | 'unknown';
    tree?: string;
    files?: string[];
    reason?: string;
}
/** Read only the source object store. All generated objects/config live in a disposable bare repo. */
export declare function probeMerge(checkout: string | undefined, base: string, head: string, signal?: AbortSignal, run?: Runner): Promise<MergeProbe>;
export interface SnapshotInput {
    repo: string;
    prs: number[];
    base?: string;
    workflow?: string;
    checkout?: string;
}
export declare function validateSnapshot(input: SnapshotInput): SnapshotInput & {
    base: string;
    workflow: string;
};
/** Every request is fresh; memoization only shares identical reads within this invocation. */
export declare function reviewSnapshot(input: SnapshotInput, run?: Runner): Promise<{
    version: number;
    status: string;
    repo: string;
    workflow: string;
    observedAt: string;
    base: {
        ci: {
            status: string;
            reason: string;
        } | {
            coverage: string;
            jobsTruncated: boolean;
            jobs: {
                name: string;
                status: string;
                conclusion: string | null;
            }[];
            prAssociation?: string | undefined;
            status: string;
            conclusion: string | null;
            event: "push" | "pull_request";
            headSha: string;
            name: string;
            url: string;
            attempt: unknown;
            reason?: undefined;
        };
        error?: string | undefined;
        ref: string;
        sha: string;
    };
    prs: ({
        number: number;
        title: string;
        url: string;
        author: string;
        state: string;
        draft: boolean;
        reviewDecision: string;
        headSha: string;
        prBaseSha: string;
        prBaseRef: string;
        headRepo: string;
        maintainerCanModify: boolean;
        additions: unknown;
        deletions: unknown;
        changedFiles: unknown;
        files: string[];
        filesTruncated: boolean;
        risks: (string | false)[];
        issues: {
            number: unknown;
            url: string;
            assignees: string[];
            claimStatus: string;
            coverage: string;
            truncated: boolean;
            claims: {
                author: string;
                url: string;
                excerpt: string;
            }[];
        }[];
        issuesTruncated: boolean;
        ci: {
            status: string;
            reason: string;
        } | {
            coverage: string;
            jobsTruncated: boolean;
            jobs: {
                name: string;
                status: string;
                conclusion: string | null;
            }[];
            prAssociation?: string | undefined;
            status: string;
            conclusion: string | null;
            event: "push" | "pull_request";
            headSha: string;
            name: string;
            url: string;
            attempt: unknown;
            reason?: undefined;
        };
        githubMerge: {
            mergeable: boolean | null;
            mergeStateStatus: string;
            baseRef: string;
            baseSha: string;
            matchesRequestedBase: boolean;
            coverage: string;
        };
        merge: MergeProbe;
        status?: undefined;
        reason?: undefined;
    } | {
        number: number;
        status: string;
        reason: string;
        title?: undefined;
        url?: undefined;
        author?: undefined;
        state?: undefined;
        draft?: undefined;
        reviewDecision?: undefined;
        headSha?: undefined;
        prBaseSha?: undefined;
        prBaseRef?: undefined;
        headRepo?: undefined;
        maintainerCanModify?: undefined;
        additions?: undefined;
        deletions?: undefined;
        changedFiles?: undefined;
        files?: undefined;
        filesTruncated?: undefined;
        risks?: undefined;
        issues?: undefined;
        issuesTruncated?: undefined;
        ci?: undefined;
        githubMerge?: undefined;
        merge?: undefined;
    })[];
    limits: {
        prs: number;
        filesPerPr: number;
        closingIssuesPerPr: number;
        commentsPerIssue: number;
        jobsPerRun: number;
    };
    scope: string;
}>;
export declare function renderSnapshot(value: Awaited<ReturnType<typeof reviewSnapshot>>): string;
export declare function commandReview(args: string[]): Promise<number>;
