#!/usr/bin/env node
import { addTask, listTasks } from "./commands.js";

function printHelp(): void {
	console.log("Usage:");
	console.log('  task-cli add "<description>"');
	console.log("  task-cli list [todo|in-progress|done]");
}

function main(): void {
	const [command, ...args] = process.argv.slice(2);

	switch (command) {
		case "add":
			addTask(args[0]);
			break;
		case "list":
			listTasks(args[0]);
			break;
		default:
			printHelp();
			if (command !== undefined) {
				console.error(`Error: Unknown command "${command}".`);
				process.exitCode = 1;
			}
			break;
	}
}

try {
	main();
} catch (error: unknown) {
	const message = error instanceof Error ? error.message : String(error);
	console.error(`Unexpected error: ${message}`);
	process.exitCode = 1;
}
