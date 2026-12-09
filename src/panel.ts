import { connectHost } from "@aiworker/sdk";
import { applyHostReady } from "@aiworker/sdk/ui";
import { mountController } from "./panel/controller.js";
import { mountDevice } from "./panel/device.js";
import { setLocale } from "./panel/i18n.js";

const root = document.querySelector<HTMLElement>("#root");
if (!root) throw new Error("Panel root is missing");
const host = connectHost();
const device = mountDevice();
const offTheme = host.onReady((ready) => {
  setLocale(ready.locale);
  applyHostReady(ready, document.documentElement);
  device.update(ready.device, ready.surface);
  document.documentElement.classList.add("oc-themed");
  root.style.visibility = "visible";
});
const unmount = mountController(host, root);
window.addEventListener(
  "pagehide",
  () => {
    offTheme();
    device.dispose();
    unmount();
    host.dispose();
  },
  { once: true },
);
