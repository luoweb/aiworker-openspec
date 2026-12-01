import { mountButton, mountTextField } from "@aiworker/sdk/ui";
import { isChangeName } from "../model.js";
import { ServiceRequestError, type Client, type Scope } from "./client.js";
import { addButtonIcon } from "./button-icon.js";
import { strings } from "./i18n.js";

type Attempt = { scope: Scope; name: string; goal: string };
type Mode =
  | "editing"
  | "submitting"
  | "reconciling"
  | "read-failed"
  | "observed-existing"
  | "confirmed-success";

export function mountCreateDialog(
  client: Pick<Client, "create" | "list">,
  callbacks: {
    current: () => Scope | null;
    created: (scope: Scope) => void;
    inspect: (scope: Scope, name: string) => void;
  },
) {
  const dialog = document.createElement("dialog");
  const form = document.createElement("form");
  const heading = document.createElement("h2");
  heading.id = "new-change-title";
  dialog.setAttribute("aria-labelledby", heading.id);
  heading.textContent = strings.newChangeTitle;
  const nameRoot = document.createElement("div");
  const goalRoot = document.createElement("div");
  let name = "";
  let goal = "";
  let mode: Mode = "editing";
  let attempt: Attempt | null = null;
  let draftScope: Scope | null = null;
  let messageText = "";
  let generation = 0;
  let disposed = false;
  const nameField = mountTextField(nameRoot, {
    label: strings.changeNameLabel,
    value: "",
    placeholder: "add-change-board",
    mono: true,
    onChange: (value) => {
      name = value;
      nameField.update({ value, error: undefined });
    },
  });
  const goalField = mountTextField(goalRoot, {
    label: strings.goalLabel,
    value: "",
    placeholder: strings.goalPlaceholder,
    multiline: true,
    rows: 4,
    onChange: (value) => {
      goal = value;
      goalField.update({ value, error: undefined });
    },
  });
  const message = document.createElement("p");
  message.setAttribute("role", "status");
  const actions = document.createElement("div");
  actions.className = "create-actions";
  const cancelRoot = document.createElement("span");
  const submitRoot = document.createElement("span");
  const retryRoot = document.createElement("span");
  const inspectRoot = document.createElement("span");
  const forgetRoot = document.createElement("span");
  const dismiss = mountButton(cancelRoot, {
    label: strings.cancel,
    variant: "secondary",
    size: "sm",
    onClick: () => dialog.close(),
  });
  const submit = mountButton(submitRoot, {
    label: strings.create,
    variant: "default",
    size: "sm",
    onClick: () => void submitChange(),
  });
  addButtonIcon(submitRoot, "create");
  const retry = mountButton(retryRoot, {
    label: strings.retryRead,
    variant: "secondary",
    size: "sm",
    onClick: () => void reconcile(),
  });
  const inspect = mountButton(inspectRoot, {
    label: strings.inspectChange,
    variant: "secondary",
    size: "sm",
    onClick: () => {
      if (!attempt || !sameContext(attempt.scope)) return;
      callbacks.inspect(attempt.scope, attempt.name);
      dialog.close();
    },
  });
  const forget = mountButton(forgetRoot, {
    label: strings.dismissAttempt,
    variant: "ghost",
    size: "sm",
    onClick: () => {
      if (mode === "submitting" || mode === "reconciling") return;
      const contextChanged = !!attempt && !sameContext(attempt.scope);
      if (mode === "read-failed" && !contextChanged) return;
      const originalAttempt = attempt;
      attempt = null;
      if (contextChanged) {
        discardDraft();
        if (mode === "read-failed") {
          attempt = originalAttempt;
          messageText = strings.creationUnknownRetry;
        } else mode = "editing";
        dialog.close();
        return;
      }
      draftScope = callbacks.current();
      mode = "editing";
      messageText = "";
      paint();
    },
  });
  actions.append(cancelRoot, forgetRoot, retryRoot, inspectRoot, submitRoot);
  form.append(heading, nameRoot, goalRoot, message, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void submitChange();
  });
  dialog.append(form);
  document.body.append(dialog);

  const sameContext = (scope: Scope) => {
    const current = callbacks.current();
    return (
      current?.directory === scope.directory &&
      current.root === scope.root &&
      current.planning === scope.planning
    );
  };
  function discardDraft() {
    draftScope = null;
    name = "";
    goal = "";
    messageText = "";
    nameField.update({ value: "", error: undefined });
    goalField.update({ value: "", error: undefined });
  }
  dialog.addEventListener("close", () => {
    if (!attempt && draftScope && !sameContext(draftScope)) discardDraft();
  });
  function paint() {
    if (disposed) return;
    const current = callbacks.current();
    const origin = attempt?.scope ?? draftScope;
    const usable = origin ? sameContext(origin) : current !== null;
    const busy = mode === "submitting" || mode === "reconciling";
    nameField.update({
      label: strings.changeNameLabel,
      disabled: busy || mode === "read-failed" || mode === "observed-existing",
    });
    goalField.update({
      label: strings.goalLabel,
      placeholder: strings.goalPlaceholder,
      disabled: busy || mode === "read-failed" || mode === "observed-existing",
    });
    dismiss.update({ label: strings.cancel });
    submit.update({
      label: strings.create,
      disabled: mode !== "editing" || !usable,
      loading: mode === "submitting",
    });
    retryRoot.hidden = mode !== "read-failed";
    retry.update({
      label: strings.retryRead,
      disabled: mode !== "read-failed",
      loading: mode === "reconciling",
    });
    inspectRoot.hidden = mode !== "observed-existing";
    inspect.update({
      label: strings.inspectChange,
      disabled: mode !== "observed-existing" || !usable,
    });
    forgetRoot.hidden = !attempt || busy || (mode === "read-failed" && usable);
    forget.update({ label: strings.dismissAttempt, disabled: busy });
    heading.textContent = strings.newChangeTitle;
    const contextNotice =
      origin && !usable ? strings.returnToOriginal(origin.directory, origin.root) : "";
    message.textContent = messageText + contextNotice;
    message.hidden = !message.textContent;
  }
  async function reconcile() {
    if (!attempt || (mode !== "reconciling" && mode !== "read-failed")) return;
    const original = attempt;
    const currentGeneration = ++generation;
    mode = "reconciling";
    messageText = strings.checkingMatchingChange;
    paint();
    try {
      const listing = await client.list(
        original.scope.directory,
        original.scope.root,
        original.scope.planning,
      );
      if (disposed || currentGeneration !== generation) return;
      if (listing.changes.some((entry) => entry.id === original.name)) {
        mode = "observed-existing";
        messageText = strings.existingChangeFound;
      } else {
        mode = "editing";
        messageText = strings.noMatchingChangeFound;
      }
    } catch (caught) {
      if (disposed || currentGeneration !== generation) return;
      mode = "read-failed";
      messageText = strings.creationUnknownWithError(
        caught instanceof Error ? caught.message : strings.originalProjectUnreadable,
      );
    }
    paint();
  }
  async function submitChange() {
    if (mode !== "editing" || disposed) return;
    const current = callbacks.current();
    if (
      !current ||
      (draftScope && !sameContext(draftScope)) ||
      (attempt && !sameContext(attempt.scope))
    ) {
      paint();
      return;
    }
    const submittedName = name.trim();
    const submittedGoal = goal.trim();
    if (!isChangeName(submittedName)) {
      nameField.update({ error: strings.invalidChangeName });
      return;
    }
    if (!submittedGoal) {
      goalField.update({ error: strings.goalRequired });
      return;
    }
    attempt = { scope: current, name: submittedName, goal: submittedGoal };
    const original = attempt;
    const currentGeneration = ++generation;
    mode = "submitting";
    messageText = "";
    paint();
    try {
      await client.create(original.scope, original.name, original.goal);
      if (disposed || currentGeneration !== generation) return;
      mode = "confirmed-success";
      messageText = strings.changeCreated;
      paint();
      if (sameContext(original.scope)) callbacks.created(original.scope);
      if (dialog.open) dialog.close();
      attempt = null;
      draftScope = null;
      name = "";
      goal = "";
      nameField.update({ value: "" });
      goalField.update({ value: "" });
      mode = "editing";
      messageText = "";
      paint();
    } catch (caught) {
      if (disposed || currentGeneration !== generation) return;
      if (
        caught instanceof ServiceRequestError &&
        !caught.outcome &&
        caught.code !== "CLI_TIMEOUT"
      ) {
        mode = "editing";
        messageText = caught.message;
        paint();
        return;
      }
      mode = "reconciling";
      await reconcile();
    }
  }
  return {
    open() {
      if (!disposed && !dialog.open) {
        if (!attempt && draftScope && !sameContext(draftScope)) discardDraft();
        draftScope ??= callbacks.current();
        paint();
        dialog.showModal();
      }
    },
    update: paint,
    dispose() {
      disposed = true;
      generation++;
      dismiss.dispose();
      submit.dispose();
      retry.dispose();
      inspect.dispose();
      forget.dispose();
      nameField.dispose();
      goalField.dispose();
      if (dialog.open) dialog.close();
      dialog.remove();
    },
  };
}
