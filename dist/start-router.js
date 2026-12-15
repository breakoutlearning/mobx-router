import director from "director/build/director.js";
import { autorun } from "mobx";
import { viewsForDirector } from "./utils.js";
// director is a UMD script that Node loads as CommonJS. Node can only find
// its exports through the default import.
const { Router: DirectorRouterClass } = director;
const createDirectorRouter = (views, store, config = {}) => {
    const router = new DirectorRouterClass(Object.assign({}, viewsForDirector(views, store, config)));
    router
        .configure(config)
        // set fallback to /#/ only when hash routing
        .init(config.html5history === false ? "/" : undefined);
    return router;
};
export const startRouter = (routes, store, config = {}) => {
    //create director configuration
    const defaultDirectorConfig = {
        html5history: true,
    };
    const directorConfig = Object.assign(defaultDirectorConfig, config);
    const directorRouter = createDirectorRouter(routes, store, directorConfig);
    //autorun and watch for path changes
    autorun(() => {
        const { currentPath } = store.router;
        if (currentPath) {
            if (directorConfig.html5history) {
                if (currentPath !== window.location.pathname + window.location.search) {
                    window.history.pushState(null, "", currentPath);
                }
            }
            else {
                const hash = `#${currentPath}`;
                if (hash !== window.location.hash) {
                    window.history.pushState(null, "", `/${hash}`);
                }
            }
        }
    });
    return directorRouter;
};
//# sourceMappingURL=start-router.js.map