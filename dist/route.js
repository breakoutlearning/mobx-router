import { toJS } from 'mobx';
import queryString from 'query-string';
import { paramRegex, optionalRegex } from './regex.js';
import { getRegexMatches } from './utils.js';
export class Route {
    constructor({ path, component, onEnter, beforeExit, onParamsChange, beforeEnter, onExit, title, }) {
        //props
        Object.defineProperty(this, "path", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "originalPath", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "rootPath", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "component", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "title", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        //lifecycle methods
        Object.defineProperty(this, "onEnter", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "beforeEnter", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "beforeExit", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "onParamsChange", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "onExit", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.path = path;
        this.component = component;
        this.onEnter = onEnter;
        this.beforeExit = beforeExit;
        this.onParamsChange = onParamsChange;
        this.beforeEnter = beforeEnter;
        this.title = title;
        this.onExit = onExit;
        this.originalPath = this.path;
        //if there are optional parameters, replace the path with a regex expression
        this.path =
            this.path.indexOf('?') === -1
                ? this.path
                : this.path.replace(optionalRegex, '/?([^/]*)?$');
        this.rootPath = this.getRootPath();
        //bind
        this.getRootPath = this.getRootPath.bind(this);
        this.replaceUrlParams = this.replaceUrlParams.bind(this);
        this.getParamsObject = this.getParamsObject.bind(this);
    }
    /*
   Sets the root path for the current path, so it's easier to determine if the route entered/exited or just some params changed
   Example: for '/' the root path is '/', for '/profile/:username/:tab' the root path is '/profile'
   */
    getRootPath() {
        return `/${this.path.split('/')[1]}`;
    }
    /*
   replaces url params placeholders with params from an object
   Example: if url is /book/:id/page/:pageId and object is {id:100, pageId:200} it will return /book/100/page/200
   */
    replaceUrlParams(params, queryParams = {}) {
        const jsParams = params && toJS(params);
        const jsQueryParams = toJS(queryParams);
        const queryParamsString = queryString
            .stringify(jsQueryParams)
            .toString();
        const hasQueryParams = queryParamsString !== '';
        let newPath = this.originalPath;
        getRegexMatches(this.originalPath, paramRegex, 
        // eslint-disable-next-line
        ([_fullMatch, paramKey, paramKeyWithoutColon]) => {
            const value = jsParams
                ? jsParams[paramKeyWithoutColon]
                : undefined;
            newPath =
                value !== undefined
                    ? newPath.replace(paramKey, value.toString())
                    : newPath.replace(`/${paramKey}`, '');
        });
        return `${newPath}${hasQueryParams ? `?${queryParamsString}` : ''}`.toString();
    }
    /*
   converts an array of params [123, 100] to an object
   Example: if the current this.path is /book/:id/page/:pageId it will return {id:123, pageId:100}
   */
    getParamsObject(paramValues) {
        const params = [];
        getRegexMatches(this.originalPath, paramRegex, 
        // eslint-disable-next-line
        ([_fullMatch, _paramKey, paramKeyWithoutColon]) => {
            params.push(paramKeyWithoutColon);
        });
        const result = paramValues.reduce((obj, paramValue, index) => {
            obj[params[index]] = paramValue;
            return obj;
        }, {});
        return result;
    }
}
//# sourceMappingURL=route.js.map