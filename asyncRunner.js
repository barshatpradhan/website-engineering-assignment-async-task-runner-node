import { runTaskWithPromise } from "./promiseRunner.js";

export async function runTasksAsync(tasks) {
  try {
    console.log("\nRunning ALL tasks using async/await + Promise.all()\n");

    const results = await Promise.all(
      tasks.map(task => runTaskWithPromise(task))
    );

    console.log("\nAll Tasks Completed:");
    console.log(results);

  } catch (error) {
    console.error("\nTask Execution Failed:", error.message);
  }
}
