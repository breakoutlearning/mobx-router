import type { Router } from "director/build/director.js";
import { DirectorConfig } from "./utils.js";
import { RoutesConfig } from "./route.js";
import { Store } from "./router-store.js";
export type { Router as DirectorRouter };
export declare const startRouter: <T extends Store>(routes: RoutesConfig<T>, store: T, config?: DirectorConfig) => Router;
//# sourceMappingURL=start-router.d.ts.map