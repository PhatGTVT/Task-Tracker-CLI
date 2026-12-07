export const TASK_STATUSES = ["todo", "in-progress", "done"] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];

export interface Task {
	id: number;
	description: string;
	status: TaskStatus;
	createdAt: string;
	updatedAt: string;
}
