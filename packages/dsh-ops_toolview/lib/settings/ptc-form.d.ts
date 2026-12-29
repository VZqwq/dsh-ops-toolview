export declare const Config: import("./schema.js").Descriptor & {
    '~standard': {
        version: 1;
        vendor: string;
        validate(value: unknown): {
            value: import("../ptc/config.js").PtcConfig;
        } | {
            issues: {
                message: string;
            }[];
        };
    };
};
