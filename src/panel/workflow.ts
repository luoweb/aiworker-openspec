import type { Skills } from "../contracts.js";
import type { Stage } from "../model.js";
import { strings } from "./i18n.js";

export const stages: { id: Stage; action: string }[] = [
  { id: "planning", action: "propose" },
  { id: "ready", action: "apply" },
  { id: "progress", action: "apply" },
  { id: "complete", action: "archive" },
];

const stageLabels: Record<Stage, () => string> = {
  planning: () => strings.stagePlanning,
  ready: () => strings.stageReady,
  progress: () => strings.stageInProgress,
  complete: () => strings.stageComplete,
};
const stageActions: Record<Stage, () => string> = {
  planning: () => strings.actionPropose,
  ready: () => strings.actionApply,
  progress: () => strings.actionContinue,
  complete: () => strings.actionArchive,
};

export const workflowLabel = (stage: Stage) => stageActions[stage]();
export const stageLabel = (stage: Stage) => stageLabels[stage]();

export type Workflow =
  "propose" | "ff" | "continue" | "explore" | "apply" | "update" | "verify" | "archive";
export type Destination = "current" | "chat" | "worktree";
export type WorkflowIntent = `${Workflow}:${Destination}`;
export const workflowDestinations = (workflow: Workflow): readonly Destination[] =>
  workflow === "apply" ? ["current", "chat", "worktree"] : ["current", "chat"];
export type ProjectWorkflow = "config" | "specs";
export type ProjectAction = "create config" | "update config" | "generate specs";
export const workflows: Record<Stage, readonly Workflow[]> = {
  planning: ["propose", "explore"],
  ready: ["apply", "update", "explore"],
  progress: ["apply", "verify", "update"],
  complete: ["archive", "verify"],
};
const candidates: Record<Stage, readonly Workflow[]> = {
  planning: ["propose", "ff", "continue", "explore"],
  ready: workflows.ready,
  progress: workflows.progress,
  complete: workflows.complete,
};
export const workflowSkills: Record<Workflow, string> = {
  propose: "openspec-propose",
  ff: "openspec-ff-change",
  continue: "openspec-continue-change",
  explore: "openspec-explore",
  apply: "openspec-apply-change",
  update: "openspec-update-change",
  verify: "openspec-verify-change",
  archive: "openspec-archive-change",
};

/** Configured or installed workflows; null preserves defaults when the profile is unknown. */
export function availableWorkflows(skills: Skills | null): ReadonlySet<Workflow> | null {
  const profile = skills?.profile;
  if (!skills || !profile) return null;
  return new Set(
    (Object.keys(workflowSkills) as Workflow[]).filter(
      (workflow) =>
        profile.workflows.includes(workflow) || skills.skills.includes(workflowSkills[workflow]),
    ),
  );
}

/** A stage with no available candidate keeps its default actions. */
export function stageWorkflows(
  stage: Stage,
  available: ReadonlySet<Workflow> | null | undefined,
): readonly Workflow[] {
  if (!available) return workflows[stage];
  const offered = candidates[stage].filter((workflow) => available.has(workflow));
  return offered.length ? offered : workflows[stage];
}
