// eslint-disable-next-line
import React from 'react';
import { observer } from 'mobx-react-lite';
const LinkBase = ({ route, className, params, queryParams, refresh = false, style = {}, children, title, router, }) => {
    if (!router) {
        console.error('The router prop must be defined for a Link component to work!');
        return null;
    }
    return (React.createElement("a", { style: style, className: className, onClick: (e) => {
            const middleClick = e.button === 2;
            const cmdOrCtrl = e.metaKey || e.ctrlKey;
            const openinNewTab = middleClick || cmdOrCtrl;
            const shouldNavigateManually = refresh || openinNewTab || cmdOrCtrl;
            if (!shouldNavigateManually) {
                e.preventDefault();
                router.goTo(route, params, queryParams);
            }
        }, href: route.replaceUrlParams(params, queryParams) }, title || children));
};
export const Link = observer(LinkBase);
//# sourceMappingURL=Link.js.map