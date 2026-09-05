import { type App } from './ir';
export interface DemoConfig {
    id: string;
    name: string;
    archetype: string;
    description: string;
    intent: string;
    build: () => App;
}
export declare const demos: DemoConfig[];
export declare function getDemo(id: string): DemoConfig | undefined;
/** Axiom — the hero demo (reference page, shows the full substrate) */
export declare const axiomDemo: DemoConfig;
/** Archived demos — accessible but not prominent */
export declare const archivedDemos: DemoConfig[];
//# sourceMappingURL=demos.d.ts.map