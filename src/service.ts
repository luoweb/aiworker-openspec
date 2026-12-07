import { createOpenSpecService } from "./service/http.js";
import { createServiceHost, type JsonValue } from "@aiworker/sdk";

export { createOpenSpecService } from "./service/http.js";
export { runOpenSpec, resolveOpenSpecLaunch, resolveWindowsCommand } from "./service/cli.js";

export function createHostedService(env: NodeJS.ProcessEnv = process.env) {
  const token = env.AIWORKER_SERVICE_TOKEN ?? env.OPENCHAMBER_SERVICE_TOKEN;
  if (!token) throw new Error("AiWorker service token is required.");
  const callback = env.AIWORKER_HOST_CALLBACK_URL ?? env.OPENCHAMBER_HOST_CALLBACK_URL;
  const hostEnv = {
    ...env,
    AIWORKER_SERVICE_TOKEN: token,
    ...(callback ? { AIWORKER_HOST_CALLBACK_URL: callback } : {}),
  };
  const host = createServiceHost({ env: hostEnv });
  return createOpenSpecService(token, undefined, {
    notify: async (topic, data) => {
      await host.emit(topic, data as JsonValue);
    },
  });
}

const port = Number(process.env.AIWORKER_SERVICE_PORT ?? process.env.OPENCHAMBER_SERVICE_PORT);
const token = process.env.AIWORKER_SERVICE_TOKEN ?? process.env.OPENCHAMBER_SERVICE_TOKEN;
if (token && Number.isSafeInteger(port) && port > 0)
  createHostedService().listen(port, "127.0.0.1");
