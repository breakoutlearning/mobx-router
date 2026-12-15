declare module "director/build/director.js" {
  export class Router {
    constructor(routes: any);
    configure(config: any): this;
    init(path?: string): void;
    dispatch(method: "on", path: string): void;
  }
  const director: { Router: typeof Router };
  export default director;
}
