import type { Stage } from "../model.js";
import { strings } from "./i18n.js";

export const stages: { id: Stage; action: string }[] = [
  { id: "planning", action: "propose" },
  { id: "ready", action: "apply" },
  { id: "progress", action: "continue" },
  { id: "complete", action: "archive" },
];

const labels: Record<Stage, () => string> = {
  planning: () => strings.stagePlanning,
  ready: () => strings.stageReady,
  progress: () => strings.stageInProgress,
  complete: () => strings.stageComplete,
};

const actions: Record<Stage, () => string> = {
  planning: () => strings.actionPropose,
  ready: () => strings.actionApply,
  progress: () => strings.actionContinue,
  complete: () => strings.actionArchive,
};

export const workflowLabel = (stage: Stage) => actions[stage]();
export const stageLabel = (stage: Stage) => labels[stage]();
