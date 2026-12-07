import { mountMenu, type MenuItem } from "@aiworker/sdk/ui";
import type { Stage } from "../model.js";
import { mountWorkflowButton } from "./workflow-button.js";
import { strings } from "./i18n.js";
import {
  workflowDestinations,
  stageWorkflows,
  type Workflow,
  type WorkflowIntent,
} from "./workflow.js";

export type PrimaryIntent = WorkflowIntent;
type State = {
  id: string;
  stage: Stage;
  disabled: boolean;
  pending?: boolean;
  available?: ReadonlySet<Workflow> | null;
  action: (intent: PrimaryIntent) => void;
};

const actionLabel = (workflow: Workflow): string => {
  switch (workflow) {
    case "propose":
      return strings.actionPropose;
    case "ff":
      return strings.workflowFf;
    case "continue":
      return strings.actionContinue;
    case "explore":
      return strings.explore;
    case "apply":
      return strings.actionApply;
    case "update":
      return strings.workflowUpdate;
    case "verify":
      return strings.verify;
    case "archive":
      return strings.actionArchive;
  }
};

export function mountPrimaryAction(root: HTMLElement) {
  root.classList.add("workflow-actions");
  const controls = new Map<
    Workflow,
    { root: HTMLElement; handle: ReturnType<typeof mountWorkflowButton> }
  >();
  let state: State | null = null;
  let opened: State | null = null;
  const moreRoot = document.createElement("span");
  const more = mountMenu(moreRoot, {
    label: strings.moreLabel,
    variant: "secondary",
    size: "sm",
    items: [],
    onSelect: (id) => {
      const captured = opened;
      opened = null;
      if (
        !captured ||
        !state ||
        state.disabled ||
        state.pending ||
        captured.id !== state.id ||
        captured.stage !== state.stage
      )
        return;
      const intent = stageWorkflows(captured.stage, captured.available)
        .slice(1)
        .flatMap((workflow) =>
          workflowDestinations(workflow).map(
            (destination): WorkflowIntent => `${workflow}:${destination}`,
          ),
        )
        .find((intent) => intent === id);
      if (intent) captured.action(intent);
    },
  });
  const trigger = moreRoot.querySelector("button")!;
  trigger.setAttribute("aria-label", strings.moreLabel);
  const capture = (event: Event) => {
    if (!state || state.disabled || state.pending) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (trigger.getAttribute("aria-expanded") !== "true") opened = state;
  };
  trigger.addEventListener("click", capture, true);
  return {
    update(next: State) {
      state = next;
      const offered = stageWorkflows(next.stage, next.available);
      const order = offered.slice(0, 1);
      const hasMore = offered.length > 1;
      if (!hasMore) moreRoot.remove();
      else if (moreRoot.parentElement !== root) root.prepend(moreRoot);
      for (const [workflow, control] of controls)
        if (!order.includes(workflow)) {
          control.handle.dispose();
          control.root.remove();
          controls.delete(workflow);
        }
      for (const [index, workflow] of order.entries()) {
        let control = controls.get(workflow);
        if (!control) {
          const target = document.createElement("span");
          control = { root: target, handle: mountWorkflowButton(target) };
          controls.set(workflow, control);
        }
        const label = actionLabel(workflow);
        const destinations = workflowDestinations(workflow);
        const hint = strings.addToChatHint(label, destinations.includes("worktree"));
        control.handle.update({
          label,
          variant: workflow === offered[0] ? "default" : "secondary",
          tooltip: hint,
          disabled: next.disabled || next.pending,
          identity: JSON.stringify([next.id, next.stage, next.action]),
          activate: () => next.action(`${workflow}:current`),
          items: destinations
            .filter((destination) => destination !== "current")
            .map((destination) => ({
              id: destination,
              label: destination === "chat" ? strings.newChat : strings.newWorktree,
              disabled: next.disabled || next.pending,
            })),
          select: (id) => {
            const destination = destinations.find((item) => item !== "current" && item === id);
            if (destination) next.action(`${workflow}:${destination}`);
          },
        });
        const position = index + (hasMore ? 1 : 0);
        if (root.children[position] !== control.root)
          root.insertBefore(control.root, root.children[position] ?? null);
      }
      const items: MenuItem[] = [];
      for (const workflow of offered.slice(1)) {
        if (items.length) items.push({ separator: true });
        const label = actionLabel(workflow);
        for (const destination of workflowDestinations(workflow)) {
          const place = {
            current: strings.placeCurrent,
            chat: strings.placeChat,
            worktree: strings.placeWorktree,
          }[destination];
          items.push({
            id: `${workflow}:${destination}`,
            label: strings.inPlaceLabel(label, place),
            disabled: next.disabled || next.pending,
          });
        }
      }
      more.update({ items });
      trigger.disabled = next.disabled || !!next.pending;
    },
    dispose() {
      state = opened = null;
      trigger.removeEventListener("click", capture, true);
      more.dispose();
      moreRoot.remove();
      for (const control of controls.values()) {
        control.handle.dispose();
        control.root.remove();
      }
      controls.clear();
    },
  };
}
