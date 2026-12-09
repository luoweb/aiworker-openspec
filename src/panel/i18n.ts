/**
 * Panel-localised copy. An extension iframe cannot read the host React i18n
 * context, so the host language is taken from `HostReadyContext.locale` and
 * mapped to one of the dictionaries below. Unknown locales fall back to
 * English; Chinese variants other than Simplified Chinese never receive
 * Simplified strings.
 */

const en = {
  // Shared controls and status words
  retry: "Retry",
  cancel: "Cancel",
  refresh: "Refresh",
  delete: "Delete",
  create: "Create",
  close: "Close",
  explore: "Explore",
  verify: "Verify",
  copy: "Copy",
  loading: "Loading…",
  backToChanges: "Back to changes",
  copyChangeName: "Copy change name",
  deleteChange: "Delete change",
  recordedObjective: "Recorded objective",
  planningArtefacts: "Planning artefacts",
  taskCompletion: "Task completion",
  complete: "Complete",
  pending: "Pending",
  openSpecQuickstart: "OpenSpec quickstart",
  panelTitle: "OpenSpec",
  newChangeButton: "New change",
  archiveAllButton: "Archive all",
  refreshLabel: "Refresh",
  settingsLabel: "Settings",
  collapseAll: "Collapse all",
  expandAll: "Expand all",
  filterLabel: "Filter",
  boardTallyText: (changes: number, done: number, total: number) =>
    `${changes} changes · ${done} of ${total} tasks complete`,
  noProjectSelected: "No project selected",
  invalidServiceData: "The local OpenSpec service returned invalid data.",
  creationUnknownCheck: "Creation outcome is unknown; check the original project before retrying.",
  deletionUnknownCheck: "Deletion outcome is unknown; check the original project before retrying.",
  contextChanged: "OpenSpec context changed.",
  sessionReadLimit: "Session read limit reached. Refresh to clear retained reads.",
  readFailed: "OpenSpec read failed.",
  serviceNoOpenspecRoot: "This directory does not resolve to an OpenSpec project.",
  serviceCliUnavailable:
    "The OpenSpec CLI is unavailable. Install the openspec CLI on the server, then retry.",
  serviceCliTimeout: "The OpenSpec CLI request timed out.",
  serviceRootChanged: "OpenSpec root changed.",
  servicePlanningChanged: "OpenSpec planning target changed.",
  changeNoLongerListed: "Change is no longer listed.",
  documentTaskFallback: "Document task",
  documentImageFallback: "Image",

  // Stages and workflow actions
  stagePlanning: "Planning",
  stageReady: "Ready",
  stageInProgress: "In progress",
  stageComplete: "Complete",
  stageArchived: "Archived",
  actionPropose: "Propose",
  actionApply: "Apply",
  actionContinue: "Continue",
  actionArchive: "Archive",
  workflowFf: "Fast-forward",
  workflowUpdate: "Update",
  moreLabel: "More",
  newChat: "New chat",
  newWorktree: "New worktree",
  addToChatHint: (label: string, worktree: boolean) =>
    `Add ${label} to the current chat. Use the arrow to run it in a new chat${worktree ? " or worktree" : ""}.`,
  placeCurrent: "current chat",
  placeChat: "new chat",
  placeWorktree: "new worktree",
  inPlaceLabel: (label: string, place: string) => `${label} in ${place}`,

  // Board
  newChange: "new change",
  archiveAll: "archive all",
  searchChanges: "Search changes",
  boardTally: (changes: number, done: number, total: number) =>
    `${changes} changes · ${done} of ${total} tasks complete`,
  selectProjectNotice: "Select an AiWorker project or worktree to view its OpenSpec changes.",
  changesUnreadable: (ids: string) => `${ids} could not be read. Refresh to try again.`,
  noMatchingChanges: "No matching changes",
  noChangesHere: "No changes here",
  artefactsLabel: (done: number, total: number, noTasks: boolean) =>
    `${done} of ${total} artefacts${noTasks ? " · No tasks yet" : ""}`,
  tasksComplete: (done: number, total: number) => `${done} of ${total} tasks complete`,
  changeUnavailableCard: (id: string) => `${id} is no longer available.`,
  changeStaleCard: (id: string) => `${id} is stale; latest summary unavailable.`,

  // Detail
  goalUnavailable: "Goal unavailable",
  changeUnavailableDetail: "This change is no longer available. Refresh or return to the board.",
  artefactProposal: "Proposal",
  artefactSpecs: "Specs",
  artefactDesign: "Design",
  artefactTasks: "Tasks",
  readinessWritten: "Written",
  readinessReady: "Ready to write",
  readinessBlocked: "Blocked",
  readinessSkipped: "Skipped",
  readinessReadyMessage: "Ready to write this artefact. Continue planning in chat.",
  readinessBlockedMessage: (ids: string) => `Blocked until ${ids} is written or skipped.`,
  readinessBlockedNoDetails: "Blocked by planning prerequisites; their details are not available.",
  readinessSkippedMessage: "This artefact was skipped.",
  noDocumentsForArtefact: "This artefact has no available documents yet.",
  noPlanningDocuments: "This change has no available planning documents.",
  documentReadFailed: " · Read failed",
  loadingDocument: "Loading document…",

  // Tasks view
  retryTasks: "Retry tasks",
  loadingTasks: "Loading tasks…",
  noTasksTracked: "No tasks tracked yet.",

  // Document view
  retryDocument: "Retry document",
  documentRenderingFailed: "Document rendering failed. Original source is shown.",

  // Primary workflow action
  prepareInCurrentChat: "Prepare in current chat",
  runInNewWorktree: "Run in new worktree",

  // Create dialog
  newChangeTitle: "New change",
  changeNameLabel: "Change name",
  goalLabel: "Goal",
  goalPlaceholder: "What should this change make possible?",
  retryRead: "Retry read",
  inspectChange: "Inspect change",
  dismissAttempt: "Dismiss attempt",
  creationUnknownRetry: "Creation outcome is unknown. Retry the read before creating again.",
  returnToOriginal: (directory: string, root: string) =>
    ` Return to ${directory} (OpenSpec root ${root}) to inspect or submit in the original project.`,
  checkingMatchingChange: "Checking the original project for a matching change…",
  existingChangeFound:
    "Creation outcome is unknown. An existing change with this name was found for inspection.",
  noMatchingChangeFound:
    "Creation outcome is unknown. The original project was refreshed; no matching change was found.",
  creationUnknownWithError: (error: string) =>
    `Creation outcome is unknown. ${error} Retry the read before creating again.`,
  invalidChangeName: "Use lowercase letters or digits separated by single hyphens.",
  goalRequired: "Goal is required.",
  changeCreated: "Change created.",
  originalProjectUnreadable: "The original project could not be read.",

  // Delete dialog
  deleteTitle: (name: string) => `Delete ${name}?`,
  deleteDescription: (name: string) =>
    `Permanently remove the planning folder for ${name}? This does not undo implementation or delete main specifications.`,
  checkingOriginal: "Checking the original project for this change…",
  removalNotConfirmed:
    "Removal was not confirmed. The change is still listed. Close and confirm again before another attempt.",
  deletionUnresolved:
    "Deletion outcome is unresolved. Retry the read of the original project before another attempt.",

  // Archive dialog
  archiveAllTitle: "Archive all completed changes?",
  archiveAllDescription:
    "This creates a new session and sends a prompt to archive completed changes in this project. Unfinished changes will be skipped. The board stays open; use Refresh to see updates.",
  startArchiving: "Start archiving",

  // Controller notices and toasts
  planningTargetChanged: "Planning target changed. Refresh to establish the new scope.",
  changeNotAvailableInspect: "The observed change is no longer available for inspection.",
  changeCouldNotRead: "Change could not be read.",
  boardCouldNotLoad: "The board could not be loaded.",
  promptPrepared: "Workflow prompt prepared in the open composer.",
  promptFailed: "The workflow prompt could not be prepared.",
  cannotOpenQuickstart: "Cannot open quickstart",
  changeNameCopied: "Change name copied",
  couldNotCopyName: "Could not copy change name",
  cannotOpenLink: "Cannot open document link",
  changeNotApplicable: "This change is no longer applicable. Refresh before starting Apply.",
  applySessionTitle: (id: string) => `Apply ${id}`,
  worktreeRetained: (name: string, directory: string) =>
    ` Worktree ${name} at ${directory} is retained.`,
  applyNotConfirmed: (session: string, sent: string, resource: string) =>
    `Session ${session} exists, but Apply submission was not confirmed (${sent}).${resource} Inspect it before another attempt.`,
  applyCreationFailed: (failure: string, resource: string) =>
    `Apply creation failed (${failure}).${resource} Inspect worktrees and sessions before another attempt.`,
  applyUnexpectedWorktree: (session: string, resource: string) =>
    `Session ${session} was returned with an unexpected worktree result.${resource} Inspect it before another attempt.`,
  applySubmitted: (session: string, unlinked: boolean) =>
    `Apply submitted in session ${session}.${unlinked ? " Its workflow reference could not be saved." : ""}`,
  applySessionNotOpened: (session: string) =>
    `Apply session ${session} exists, but it could not be opened. Inspect that session; submission will not be repeated.`,
  applyUncertain: (error: string) =>
    `Apply launch outcome is uncertain. A worktree, session or sent prompt may already exist. Inspect worktrees and sessions before another attempt; this launch will not be retried automatically. ${error}`,
  worktreeInspectionFailed: "Worktree inspection failed. No creation was requested.",
  workspaceInspectionFailed:
    "Host workspace inspection failed. Inspect worktrees and sessions before trying again.",
  workspaceInspectionTimedOut: "Host workspace inspection timed out. No creation was requested.",
  workspaceInspectionError: "Host workspace inspection failed.",
  cannotIdentifyProject:
    "Cannot identify the originating registered project. No worktree was requested.",
  sessionInspectionIncomplete:
    "Session inspection is incomplete. Inspect the project before trying again.",
  worktreeCollision: (name: string, detail: string) =>
    `Worktree or session for ${name} already exists${detail}. Inspect it instead of creating another worktree.`,
  archiveSessionTitle: "Archive completed OpenSpec changes",
  archiveSubmitted: (session: string, linked: boolean) =>
    linked
      ? `Archive prompt submitted in session ${session}. Use refresh to see updates.`
      : `Archive prompt submitted in session ${session}, but its workflow reference could not be saved.`,
  archiveNoModel: "No model was available.",
  archiveSubmission: (sent: string) => `Submission ${sent}.`,
  archiveNotSubmitted: (session: string, reason: string, linked: boolean) =>
    `Session ${session} exists, but the archive prompt was not submitted successfully. ${reason} Inspect this session before starting again.${linked ? "" : " Its workflow reference was not saved."}`,
  archiveSessionFailed:
    "The archive session could not be created. Inspect sessions before starting again.",
  archiveLaunchFailed: (error: string) => `Archive launch failed: ${error}`,
  archiveUncertain:
    "Archive launch outcome is uncertain. A session or submitted prompt may already exist. Inspect sessions before starting again; this launch will not be retried automatically.",

  // Workflow prompts composed into chat
  promptTarget: (id: string) => `OpenSpec change "${id}"`,
  promptGoal: (goal: string) => `\nGoal: ${goal}`,
  promptExplore: (target: string, goal: string) =>
    `Use your skill tool to load and invoke the openspec-explore skill for ${target}.${goal}\n\nInvestigate the goal, relevant code, options and trade-offs for ${target}. Discuss findings without file changes or implementation. If no goal is recorded, inspect existing context and ask the user to clarify it if necessary; do not invent a goal.`,
  promptPropose: (target: string, goal: string) =>
    `Use your skill tool to load and invoke the openspec-propose skill for ${target} (existing change).${goal}\n\nInspect ${target}'s status and current metadata. Preserve existing decisions and any recorded goal; only if current metadata has no goal, establish and record a concise goal from existing change context. Ask the user for clarification if the goal is unclear. Finish planning this existing scaffold and complete missing planning artefacts using OpenSpec's artefact instructions. Do not create another change or implement code. If the skill requires new-change creation, explain the conflict rather than creating another change.`,
  promptApply: (target: string, goal: string, progress: string) =>
    `Use your skill tool to load and invoke the openspec-apply-change skill for ${target}.${goal}${progress}\n\nComplete all remaining tasks in ${target}, then verify the implementation against its change artefacts. Resolve any issues found and verify again until all tasks are complete and verification passes. If blocked, report the blocker rather than marking unfinished work complete.`,
  promptApplyProgress: (done: number, total: number) =>
    `\n${done} of ${total} tasks complete. Pick up where implementation left off and complete the remaining tasks.`,
  promptVerify: (target: string) =>
    `Use your skill tool to load and invoke the openspec-verify-change skill for ${target}.`,
  promptArchive: (target: string) =>
    `Use your skill tool to load and invoke the openspec-archive-change skill for ${target}.`,

  // Bulk archive prompt
  archiveAllPrompt: `Archive all completed OpenSpec changes in this session's project/worktree.

Run openspec list --json for a fresh active-change listing and resolve its OpenSpec planning context, honouring declared stores and the selected CLI root. Inspect each change with openspec status --change "<name>" --json and current CLI-reported task counts. Only changes with every applicable planning artefact done or explicitly skipped, a positive task total, and all tasks complete qualify. Skip unfinished, zero-task, unavailable or unreadable changes. Never use an incomplete-work warning override or infer successful verification from a Complete card or task counts.

Use your skill tool to load and invoke the openspec-archive-change skill for each qualifying named change sequentially. Recheck completion before each archive and assess spec sync against the current main specs after any preceding archive. Preserve the skill's prerequisites, sync assessment, user choices and blockers; ask its required questions rather than treating this bulk request as permission to bypass them. Do not implement unfinished work or automatically resolve blockers.

Report archived, skipped and blocked changes with reasons. If none qualify, make no OpenSpec mutations and report that outcome.`,
} as const;

type Strings = {
  readonly [K in keyof typeof en]: (typeof en)[K] extends (...args: infer A) => string
    ? (...args: A) => string
    : string;
};

const zhCN: Strings = {
  retry: "重试",
  cancel: "取消",
  refresh: "刷新",
  delete: "删除",
  create: "创建",
  close: "关闭",
  explore: "探索",
  verify: "验证",
  copy: "复制",
  loading: "加载中…",
  backToChanges: "返回变更列表",
  copyChangeName: "复制变更名称",
  deleteChange: "删除变更",
  recordedObjective: "记录的目标",
  planningArtefacts: "规划工件",
  taskCompletion: "任务完成度",
  complete: "完成",
  pending: "待处理",
  openSpecQuickstart: "快速入门",
  panelTitle: "规格变更看板",
  newChangeButton: "新建变更",
  archiveAllButton: "全部归档",
  refreshLabel: "刷新",
  settingsLabel: "设置",
  collapseAll: "全部折叠",
  expandAll: "全部展开",
  filterLabel: "筛选",
  boardTallyText: (changes: number, done: number, total: number) =>
    `${changes} 个变更 · ${done}/${total} 个任务已完成`,
  noProjectSelected: "未选择项目",
  invalidServiceData: "本地 OpenSpec 服务返回了无效数据。",
  creationUnknownCheck: "创建结果未知。请检查原项目后再重试。",
  deletionUnknownCheck: "删除结果未知。请检查原项目后再重试。",
  contextChanged: "OpenSpec 上下文已更改。",
  sessionReadLimit: "会话读取已达上限。请刷新以清除保留的读取内容。",
  readFailed: "OpenSpec 读取失败。",
  serviceNoOpenspecRoot: "当前目录不是 OpenSpec 项目。",
  serviceCliUnavailable: "OpenSpec CLI 不可用。请在服务器上安装 openspec 后重试。",
  serviceCliTimeout: "OpenSpec 请求超时。",
  serviceRootChanged: "OpenSpec 根目录已更改。",
  servicePlanningChanged: "OpenSpec 规划目标已更改。",
  changeNoLongerListed: "此变更已不在列表中。",
  documentTaskFallback: "文档任务",
  documentImageFallback: "图片",

  stagePlanning: "规划中",
  stageReady: "就绪",
  stageInProgress: "进行中",
  stageComplete: "已完成",
  stageArchived: "已归档",
  actionPropose: "拟定",
  actionApply: "实施",
  actionContinue: "继续",
  actionArchive: "归档",
  workflowFf: "快进",
  workflowUpdate: "更新",
  moreLabel: "更多",
  newChat: "新建会话",
  newWorktree: "新建工作树",
  addToChatHint: (label: string, worktree: boolean) =>
    `将${label}添加到当前会话。使用箭头可在新会话${worktree ? "或工作树" : ""}中运行。`,
  placeCurrent: "当前会话",
  placeChat: "新会话",
  placeWorktree: "新工作树",
  inPlaceLabel: (label: string, place: string) => `在${place}中${label}`,

  newChange: "新建变更",
  archiveAll: "全部归档",
  searchChanges: "搜索变更",
  boardTally: (changes, done, total) => `${changes} 个变更 · ${done}/${total} 个任务已完成`,
  selectProjectNotice: "请选择一个 AiWorker 项目或工作树以查看其 OpenSpec 变更。",
  changesUnreadable: (ids) => `${ids} 无法读取。请刷新重试。`,
  noMatchingChanges: "没有匹配的变更",
  noChangesHere: "此处没有变更",
  artefactsLabel: (done, total, noTasks) =>
    `${done}/${total} 个工件${noTasks ? " · 暂无任务" : ""}`,
  tasksComplete: (done, total) => `${done}/${total} 个任务已完成`,
  changeUnavailableCard: (id) => `${id} 已不可用。`,
  changeStaleCard: (id) => `${id} 已过期；无法获取最新摘要。`,

  goalUnavailable: "暂无目标",
  changeUnavailableDetail: "此变更已不可用。请刷新或返回变更列表。",
  artefactProposal: "提案",
  artefactSpecs: "规格",
  artefactDesign: "设计",
  artefactTasks: "任务",
  readinessWritten: "已撰写",
  readinessReady: "可撰写",
  readinessBlocked: "已阻塞",
  readinessSkipped: "已跳过",
  readinessReadyMessage: "此工件已可撰写。请在对话中继续规划。",
  readinessBlockedMessage: (ids) => `需先撰写或跳过 ${ids} 才能继续。`,
  readinessBlockedNoDetails: "因规划前置条件而阻塞；无法获取其详情。",
  readinessSkippedMessage: "此工件已跳过。",
  noDocumentsForArtefact: "此工件暂无可用文档。",
  noPlanningDocuments: "此变更暂无可用的规划文档。",
  documentReadFailed: " · 读取失败",
  loadingDocument: "正在加载文档…",

  retryTasks: "重试读取任务",
  loadingTasks: "正在加载任务…",
  noTasksTracked: "暂无任务记录。",

  retryDocument: "重试读取文档",
  documentRenderingFailed: "文档渲染失败。已显示原始内容。",

  prepareInCurrentChat: "在当前对话中准备",
  runInNewWorktree: "在新工作树中运行",

  newChangeTitle: "新建变更",
  changeNameLabel: "变更名称",
  goalLabel: "目标",
  goalPlaceholder: "此变更应实现什么？",
  retryRead: "重试读取",
  inspectChange: "检查变更",
  dismissAttempt: "忽略此次尝试",
  creationUnknownRetry: "创建结果未知。请重试读取后再创建。",
  returnToOriginal: (directory, root) =>
    ` 请返回 ${directory}（OpenSpec 根目录 ${root}），以在原项目中检查或提交。`,
  checkingMatchingChange: "正在原项目中检查是否存在匹配的变更…",
  existingChangeFound: "创建结果未知。已找到同名变更，可进行检查。",
  noMatchingChangeFound: "创建结果未知。已刷新原项目，未找到匹配的变更。",
  creationUnknownWithError: (error) => `创建结果未知。${error} 请重试读取后再创建。`,
  invalidChangeName: "请使用小写字母或数字，并以单个连字符分隔。",
  goalRequired: "必须填写目标。",
  changeCreated: "变更已创建。",
  originalProjectUnreadable: "无法读取原项目。",

  deleteTitle: (name) => `删除 ${name}？`,
  deleteDescription: (name) =>
    `永久删除 ${name} 的规划文件夹？此操作不会撤销实施内容，也不会删除主规格。`,
  checkingOriginal: "正在原项目中检查此变更…",
  removalNotConfirmed: "删除未确认。该变更仍存在。请关闭并再次确认后再试。",
  deletionUnresolved: "删除结果未确定。请重试读取原项目后再试。",

  archiveAllTitle: "归档所有已完成的变更？",
  archiveAllDescription:
    "此操作会创建新会话并发送提示，以归档本项目中的已完成变更。未完成的变更将被跳过。看板保持打开；使用刷新查看更新。",
  startArchiving: "开始归档",

  planningTargetChanged: "规划目标已更改。请刷新以建立新的范围。",
  changeNotAvailableInspect: "所观察的变更已无法检查。",
  changeCouldNotRead: "无法读取变更。",
  boardCouldNotLoad: "无法加载看板。",
  promptPrepared: "工作流提示已准备到当前输入框。",
  promptFailed: "无法准备工作流提示。",
  cannotOpenQuickstart: "无法打开快速入门",
  changeNameCopied: "变更名称已复制",
  couldNotCopyName: "无法复制变更名称",
  cannotOpenLink: "无法打开文档链接",
  changeNotApplicable: "此变更已不适用。请在开始实施前刷新。",
  applySessionTitle: (id) => `实施 ${id}`,
  worktreeRetained: (name, directory) => ` 工作树 ${name}（位于 ${directory}）已保留。`,
  applyNotConfirmed: (session, sent, resource) =>
    `会话 ${session} 已存在，但实施提交未确认（${sent}）。${resource} 请在再次尝试前检查。`,
  applyCreationFailed: (failure, resource) =>
    `实施创建失败（${failure}）。${resource} 请在再次尝试前检查工作树和会话。`,
  applyUnexpectedWorktree: (session, resource) =>
    `会话 ${session} 返回了意外的工作树结果。${resource} 请在再次尝试前检查。`,
  applySubmitted: (session, unlinked) =>
    `实施已在会话 ${session} 中提交。${unlinked ? " 其工作流引用无法保存。" : ""}`,
  applySessionNotOpened: (session) =>
    `实施会话 ${session} 已存在，但无法打开。请检查该会话；提交不会重复。`,
  applyUncertain: (error) =>
    `实施启动结果不确定。可能已创建工作树、会话或已发送提示。请在再次尝试前检查工作树和会话；此启动不会自动重试。${error}`,
  worktreeInspectionFailed: "工作树检查失败。未请求创建。",
  workspaceInspectionFailed: "主机工作区检查失败。请在重试前检查工作树和会话。",
  workspaceInspectionTimedOut: "主机工作区检查超时。未请求创建。",
  workspaceInspectionError: "主机工作区检查失败。",
  cannotIdentifyProject: "无法确定原始注册项目。未请求创建工作树。",
  sessionInspectionIncomplete: "会话检查未完成。请在重试前检查该项目。",
  worktreeCollision: (name, detail) =>
    `适用于 ${name} 的工作树或会话已存在${detail}。请检查它，而不是创建另一个工作树。`,
  archiveSessionTitle: "归档已完成的 OpenSpec 变更",
  archiveSubmitted: (session, linked) =>
    linked
      ? `归档提示已在会话 ${session} 中提交。使用刷新查看更新。`
      : `归档提示已在会话 ${session} 中提交，但其工作流引用无法保存。`,
  archiveNoModel: "没有可用的模型。",
  archiveSubmission: (sent) => `提交状态：${sent}。`,
  archiveNotSubmitted: (session, reason, linked) =>
    `会话 ${session} 已存在，但归档提示未成功提交。${reason} 请在再次尝试前检查此会话。${linked ? "" : " 其工作流引用未保存。"}`,
  archiveSessionFailed: "无法创建归档会话。请在再次尝试前检查会话。",
  archiveLaunchFailed: (error) => `归档启动失败：${error}`,
  archiveUncertain:
    "归档启动结果不确定。可能已创建会话或已发送提示。请在再次尝试前检查会话；此启动不会自动重试。",

  promptTarget: (id) => `OpenSpec 变更“${id}”`,
  promptGoal: (goal) => `\n目标：${goal}`,
  promptExplore: (target, goal) =>
    `请使用你的 skill 工具加载并调用 openspec-explore 技能，针对 ${target}。${goal}\n\n调查 ${target} 的目标、相关代码、选项与权衡。仅讨论发现，不修改文件或实施。如果未记录目标，请检查现有上下文，必要时向用户询问澄清；请勿臆造目标。`,
  promptPropose: (target, goal) =>
    `请使用你的 skill 工具加载并调用 openspec-propose 技能，针对 ${target}（现有变更）。${goal}\n\n检查 ${target} 的状态和当前元数据。保留已有决策和已记录的目标；仅当当前元数据没有目标时，根据现有变更上下文建立并记录一个简洁目标。如果目标不清晰，请向用户询问澄清。按照 OpenSpec 的工件说明完成此现有框架的规划，并补全缺失的规划工件。请勿创建新变更或实施代码。如果技能要求创建新变更，请说明冲突，而不是创建另一个变更。`,
  promptApply: (target, goal, progress) =>
    `请使用你的 skill 工具加载并调用 openspec-apply-change 技能，针对 ${target}。${goal}${progress}\n\n完成 ${target} 中所有剩余任务，并根据其变更工件验证实施。发现问题时解决并再次验证，直到所有任务完成且验证通过。如遇到阻塞，请报告阻塞项，而不是将未完成工作标记为完成。`,
  promptApplyProgress: (done, total) =>
    `\n已完成 ${done}/${total} 个任务。从实施中断处继续，完成剩余任务。`,
  promptVerify: (target) =>
    `请使用你的 skill 工具加载并调用 openspec-verify-change 技能，针对 ${target}。`,
  promptArchive: (target) =>
    `请使用你的 skill 工具加载并调用 openspec-archive-change 技能，针对 ${target}。`,

  archiveAllPrompt: `归档本会话项目/工作树中所有已完成的 OpenSpec 变更。

运行 openspec list --json 获取最新的活动变更列表，并解析其 OpenSpec 规划上下文，遵循声明的存储区和所选 CLI 根目录。使用 openspec status --change "<name>" --json 及 CLI 报告的当前任务数逐项检查变更。只有当所有适用的规划工件均已完成或明确跳过、任务总数大于零且所有任务均完成时，变更才符合条件。跳过未完成、零任务、不可用或无法读取的变更。切勿使用未完成工作警告覆盖，也不要根据“已完成”卡片或任务数推断验证成功。

对每一个符合条件的命名变更，依次使用你的 skill 工具加载并调用 openspec-archive-change 技能。每次归档前重新检查完成状态，并在任何前置归档之后评估与当前主规格的规格同步情况。遵循技能的前置条件、同步评估、用户选择和阻塞处理；询问其必需问题，而不是将本次批量请求视为绕过它们的许可。请勿实施未完成工作，也不要自动解决阻塞。

报告已归档、已跳过和已阻塞的变更及原因。如果没有符合条件的变更，请勿进行任何 OpenSpec 变更，并报告该结果。`,
};

const dictionaries: Record<string, Strings> = {
  en,
  zh: zhCN,
  "zh-cn": zhCN,
  "zh-hans": zhCN,
  "zh-sg": zhCN,
};

/** The active dictionary. ES module live bindings let every view see a locale change. */
export let strings: Strings = en;

/** The active language tag, normalised for `document.documentElement.lang`. */
export let languageTag = "en";

/** Select the dictionary from a host locale tag. */
export function setLocale(locale: string | undefined): void {
  const raw = (locale ?? "en").trim();
  const lower = raw.toLowerCase();
  const key = lower.replace("_", "-");
  // A regional Chinese tag (zh-TW, zh-HK, …) must not inherit Simplified copy.
  const base = key.startsWith("zh-") ? undefined : dictionaries[key.split("-")[0]];
  const chosen = dictionaries[key] ?? base ?? en;
  strings = chosen;
  languageTag = chosen === zhCN ? "zh-CN" : "en";
  if (typeof document !== "undefined") {
    document.documentElement.lang = languageTag;
    document.title = strings.panelTitle;
  }
}

/** True when the active locale has translated copy. */
export const isChinese = (): boolean => strings === zhCN;

/** Localised text for a known service error code; falls back to the service message. */
export function serviceErrorText(code: string, fallback: string): string {
  switch (code) {
    case "NO_OPENSPEC_ROOT":
      return strings.serviceNoOpenspecRoot;
    case "CLI_UNAVAILABLE":
      return strings.serviceCliUnavailable;
    case "CLI_TIMEOUT":
      return strings.serviceCliTimeout;
    default:
      return fallback;
  }
}
