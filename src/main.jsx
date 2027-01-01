import { hydrate, render } from "preact";
import "@fontsource-variable/rubik";
import "./style.css";
import { App } from "./App.jsx";

const root = document.getElementById("app");
const app = <App path={location.pathname} />;
if (root.firstElementChild) hydrate(app, root);
else render(app, root);
