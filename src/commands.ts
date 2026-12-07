import { isTaskStatus, loadTasks, saveTasks } from "./storage.js";
import { TASK_STATUSES, type Task } from "./types.js";

export function addTask(rawDescription: string | undefined): void {
	const description = rawDescription?.trim();
	if (!description) {
		console.error("Error: Task description cannot be empty.");
		process.exitCode = 1;
		return;
	}

	const tasks = loadTasks();
	const nextId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
	const now = new Date().toISOString();

	const newTask: Task = {
		id: nextId,
		description,
		status: "todo",
		createdAt: now,
		updatedAt: now,
	};

	tasks.push(newTask);
	saveTasks(tasks);
	console.log(`Task added successfully (ID: ${newTask.id})`);
}

export function listTasks(rawStatus: string | undefined): void {
	if (rawStatus !== undefined && !isTaskStatus(rawStatus)) {
		console.error(
			`Error: Invalid status "${rawStatus}". Valid statuses: ${TASK_STATUSES.join(", ")}.`,
		);
		process.exitCode = 1;
		return;
	}

	const tasks = loadTasks();
	const filtered =
		rawStatus === undefined
			? tasks
			: tasks.filter((task) => task.status === rawStatus);

	if (filtered.length === 0) {
		console.log("No tasks found.");
		return;
	}

	for (const task of filtered) {
		console.log(`[${task.id}] (${task.status}) ${task.description}`);
	}
}
