import { connectHost } from "@aiworker/sdk";
import { applyHostReady } from "@aiworker/sdk/ui";
import { mountController } from "./panel/controller.js";
import { setLocale } from "./panel/i18n.js";

const root = document.querySelector<HTMLElement>("#root");
if (!root) throw new Error("Panel root is missing");
const host = connectHost();
const offTheme = host.onReady((ready) => {
  setLocale(ready.locale);
  applyHostReady(ready, document.documentElement);
  document.documentElement.classList.add("oc-themed");
  root.style.visibility = "visible";
});
const unmount = mountController(host, root);
window.addEventListener(
  "pagehide",
  () => {
    offTheme();
    unmount();
    host.dispose();
  },
  { once: true },
);
