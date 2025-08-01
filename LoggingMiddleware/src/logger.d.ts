type Stack = 'frontend' | 'backend';
type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
type Package = 'cache' | 'controller' | 'cron job' | 'db' | 'domain' | 'handler' | 'repository' | 'route' | 'service' | 'component' | 'hook' | 'page' | 'state' | 'style' | 'auth' | 'config' | 'middleware' | 'utils';
export declare function log(stack: Stack, level: Level, pkg: Package, message: string): Promise<void>;
export {};
//# sourceMappingURL=logger.d.ts.map