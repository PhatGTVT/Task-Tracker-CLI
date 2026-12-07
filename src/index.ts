import { loadTasks, saveTasks } from "./storage.js";

const tasks = loadTasks();
console.log("Loaded tasks:", tasks.length);

if (tasks.length === 0) {
	saveTasks([]);
	console.log("Initialized empty tasks.json");
}
