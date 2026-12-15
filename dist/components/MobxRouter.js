// eslint-disable-next-line
import React from 'react';
import { observer } from 'mobx-react-lite';
export const MobxRouter = observer(({ store: { router } }) => {
    return (React.createElement(React.Fragment, null, router.currentRoute && router.currentRoute.component ? (router.currentRoute.component) : (React.createElement("div", null))));
});
//# sourceMappingURL=MobxRouter.js.map