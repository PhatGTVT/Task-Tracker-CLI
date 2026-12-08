import { isTaskStatus, loadTasks, saveTasks } from "./storage.js";
import { TASK_STATUSES, type Task, type TaskStatus } from "./types.js";

function fail(message: string): null {
  console.error(`Error: ${message}`);
  process.exitCode = 1;
  return null;
}

function parseTaskId(rawId: string | undefined): number | null {
  // Kiểm tra chuỗi chỉ gồm chữ số trước khi gọi Number() để tránh "" -> 0 hoặc "1abc" bị parse nhầm
  if (!rawId || !/^\d+$/.test(rawId)) {
    return fail("Please provide a valid positive integer task ID.");
  }

  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id <= 0) {
    return fail("Please provide a valid positive integer task ID.");
  }

  return id;
}

function findTaskById(tasks: Task[], id: number): Task | null {
  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return fail(`Task with ID ${id} not found.`);
  }
  return task;
}

export function addTask(rawDescription: string | undefined): void {
  const description = rawDescription?.trim();
  if (!description) {
    fail("Task description cannot be empty.");
    return;
  }

  const tasks = loadTasks();
  // Dùng max ID + 1 thay vì tasks.length + 1 để không bị trùng ID sau khi đã xóa task cũ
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
    fail("Task description cannot be empty.");
    return;
  }

  const tasks = loadTasks();
  const task = findTaskById(tasks, id);
  if (!task) return;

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
    fail(`Task with ID ${id} not found.`);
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
  const task = findTaskById(tasks, id);
  if (!task) return;

  task.status = status;
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log(`Task ${id} marked as ${status}.`);
}

export function listTasks(rawStatus: string | undefined): void {
  if (rawStatus !== undefined && !isTaskStatus(rawStatus)) {
    fail(
      `Invalid status "${rawStatus}". Valid statuses: ${TASK_STATUSES.join(", ")}.`,
    );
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