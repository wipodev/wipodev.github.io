import { renderToString } from "preact-render-to-string";
import { App } from "./App.jsx";
import { allPaths, meta } from "./routes.js";

export { allPaths, meta };
export const render = (path) => renderToString(<App path={path} />);
