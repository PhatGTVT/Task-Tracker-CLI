import { isTaskStatus, loadTasks, saveTasks } from "./storage.js";
import { TASK_STATUSES, type Task, type TaskStatus } from "./types.js";

function parseTaskId(rawId: string | undefined): number | null {
	if (!rawId || !/^\d+$/.test(rawId)) {
		console.error("Error: Please provide a valid positive integer task ID.");
		process.exitCode = 1;
		return null;
	}

	const id = Number(rawId);
	if (!Number.isSafeInteger(id) || id <= 0) {
		console.error("Error: Please provide a valid positive integer task ID.");
		process.exitCode = 1;
		return null;
	}

	return id;
}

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

export function updateTask(
	rawId: string | undefined,
	rawDescription: string | undefined,
): void {
	const id = parseTaskId(rawId);
	if (id === null) return;

	const description = rawDescription?.trim();
	if (!description) {
		console.error("Error: Task description cannot be empty.");
		process.exitCode = 1;
		return;
	}

	const tasks = loadTasks();
	const task = tasks.find((item) => item.id === id);
	if (!task) {
		console.error(`Error: Task with ID ${id} not found.`);
		process.exitCode = 1;
		return;
	}

	task.description = description;
	task.updatedAt = new Date().toISOString();
	saveTasks(tasks);
	console.log(`Task updated successfully (ID: ${id})`);
}

export function deleteTask(rawId: string | undefined): void {
	const id = parseTaskId(rawId);
	if (id === null) return;

	const tasks = loadTasks();
	const index = tasks.findIndex((item) => item.id === id);
	if (index === -1) {
		console.error(`Error: Task with ID ${id} not found.`);
		process.exitCode = 1;
		return;
	}

	tasks.splice(index, 1);
	saveTasks(tasks);
	console.log(`Task deleted successfully (ID: ${id})`);
}

export function markTaskStatus(
	rawId: string | undefined,
	status: TaskStatus,
): void {
	const id = parseTaskId(rawId);
	if (id === null) return;

	const tasks = loadTasks();
	const task = tasks.find((item) => item.id === id);
	if (!task) {
		console.error(`Error: Task with ID ${id} not found.`);
		process.exitCode = 1;
		return;
	}

	task.status = status;
	task.updatedAt = new Date().toISOString();
	saveTasks(tasks);
	console.log(`Task ${id} marked as ${status}.`);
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
