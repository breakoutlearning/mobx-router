var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { observable, computed, action, toJS, runInAction, makeObservable, } from 'mobx';
export class RouterStore {
    constructor(store) {
        Object.defineProperty(this, "params", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
        Object.defineProperty(this, "queryParams", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
        Object.defineProperty(this, "currentRoute", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "store", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        makeObservable(this, {
            params: observable,
            queryParams: observable,
            currentRoute: observable,
            goTo: action,
            currentPath: computed,
        });
        this.store = store;
        //bind
        this.goTo = this.goTo.bind(this);
    }
    goTo(route, paramsObj, queryParamsObj) {
        return __awaiter(this, void 0, void 0, function* () {
            const nextPath = route.replaceUrlParams(paramsObj, queryParamsObj);
            const pathChanged = nextPath !== this.currentPath;
            if (!pathChanged) {
                return;
            }
            const routeChanged = !this.currentRoute || this.currentRoute !== route;
            const currentParams = toJS(this.params);
            const currentQueryParams = toJS(this.queryParams);
            const beforeExitResult = routeChanged && this.currentRoute && this.currentRoute.beforeExit
                ? yield this.currentRoute.beforeExit(this.currentRoute, currentParams, this.store, currentQueryParams, nextPath)
                : true;
            if (beforeExitResult === false) {
                return;
            }
            const beforeEnterResult = routeChanged && route.beforeEnter
                ? yield route.beforeEnter(route, toJS(paramsObj || {}), this.store, toJS(queryParamsObj || {}), nextPath)
                : true;
            if (beforeEnterResult === false) {
                return;
            }
            routeChanged &&
                this.currentRoute &&
                this.currentRoute.onExit &&
                this.currentRoute.onExit(this.currentRoute, currentParams, this.store, currentQueryParams, nextPath);
            runInAction(() => {
                this.currentRoute = route;
                this.params = toJS(paramsObj);
                this.queryParams = toJS(queryParamsObj);
            });
            const nextParams = toJS(this.params);
            const nextQueryParams = toJS(this.queryParams);
            routeChanged &&
                route.onEnter &&
                route.onEnter(route, nextParams, this.store, nextQueryParams);
            !routeChanged &&
                this.currentRoute &&
                this.currentRoute.onParamsChange &&
                this.currentRoute.onParamsChange(this.currentRoute, nextParams, this.store, nextQueryParams);
        });
    }
    get currentPath() {
        return this.currentRoute
            ? this.currentRoute.replaceUrlParams(this.params, this.queryParams)
            : '';
    }
}
//# sourceMappingURL=router-store.js.map