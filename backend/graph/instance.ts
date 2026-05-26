import { GraphManager } from "./GraphManager";

/**
 * Singleton instance of the GraphManager.
 * In a real application, this might be per-session, but for this 
 * AI graph engine, we use a centralized instance that tools can query.
 */
export const graphManager = new GraphManager();
