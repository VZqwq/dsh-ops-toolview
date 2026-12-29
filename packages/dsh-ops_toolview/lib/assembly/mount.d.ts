/** One assembly path: consumers supply policy, publishers own registration and execution. */
import type { Context } from '../host/types.js';
import type { ConsumerPlan } from './types.js';
export declare function mountConsumer(ctx: Context, plan: ConsumerPlan): void;
