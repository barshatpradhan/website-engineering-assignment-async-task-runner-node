export function runTaskWithCallback(task, callback) {
  console.log(`(Callback) Starting: ${task.name}`);

  setTimeout(() => {
    if (!task.name) {
      return callback(new Error("Invalid task name"), null);
    }

    console.log(`(Callback) Finished: ${task.name}`);
    callback(null, task.name);
  }, task.duration);
}
