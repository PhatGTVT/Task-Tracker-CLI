import fs from "node:fs";
import path from "node:path";
import { TASK_STATUSES, type Task, type TaskStatus } from "./types.js";

const TASKS_FILE_PATH = path.resolve(process.cwd(), "tasks.json");

export function isTaskStatus(value: unknown): value is TaskStatus {
	return (
		typeof value === "string" &&
		(TASK_STATUSES as readonly string[]).includes(value)
	);
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTask(value: unknown): value is Task {
	if (!isRecord(value)) return false;

	return (
		typeof value.id === "number" &&
		Number.isInteger(value.id) &&
		value.id > 0 &&
		typeof value.description === "string" &&
		isTaskStatus(value.status) &&
		typeof value.createdAt === "string" &&
		typeof value.updatedAt === "string"
	);
}

export function loadTasks(filePath: string = TASKS_FILE_PATH): Task[] {
	if (!fs.existsSync(filePath)) {
		return [];
	}

	const raw = fs.readFileSync(filePath, "utf-8").trim();
	if (raw === "") {
		return [];
	}
	// Ép kiểu sang unknown và kiểm tra từng trường bằng type guard để tránh any ngầm từ JSON.parse
	const parsed: unknown = JSON.parse(raw);
	if (!Array.isArray(parsed)) {
		throw new Error("Invalid tasks.json format: expected an array.");
	}

	const tasks: Task[] = [];
	for (const item of parsed) {
		if (!isTask(item)) {
			throw new Error("Invalid task entry found in tasks.json.");
		}
		tasks.push(item);
	}

	return tasks;
}

export function saveTasks(
	tasks: Task[],
	filePath: string = TASKS_FILE_PATH,
): void {
	const json = JSON.stringify(tasks, null, 2);
	fs.writeFileSync(filePath, `${json}\n`, "utf-8");
}
