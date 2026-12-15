import queryString from "query-string";
export const isObject = (obj) => obj && typeof obj === "object" && !Array.isArray(obj);
export const getObjectKeys = (obj) => isObject(obj) ? Object.keys(obj) : [];
export const viewsForDirector = (views, store, config) => getObjectKeys(views).reduce((obj, viewKey) => {
    const view = views[viewKey];
    obj[view.path] = (...paramsArr) => {
        const paramsObject = paramsArr
            ? view.getParamsObject(paramsArr)
            : undefined;
        let queryParamsObject;
        if (config.html5history === false) {
            // hash routing (query parameter not stored in location.search)
            const m = /\?.*$/.exec(window.location.hash);
            if (m) {
                queryParamsObject = queryString.parse(m[0]);
            }
        }
        else {
            queryParamsObject = queryString.parse(window.location.search);
        }
        store.router.goTo(view, paramsObject || {}, queryParamsObject);
    };
    return obj;
}, {});
export const getRegexMatches = (string, regexExpression, callback) => {
    let match;
    while ((match = regexExpression.exec(string)) !== null) {
        callback(match);
    }
};
//# sourceMappingURL=utils.js.map