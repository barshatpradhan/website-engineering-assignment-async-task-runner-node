export function runTaskWithPromise(task) {
  return new Promise((resolve, reject) => {
    console.log(`(Promise) Starting: ${task.name}`);

    setTimeout(() => {
      if (!task.name) {
        reject(new Error("Invalid task name"));
      } else {
        console.log(`(Promise) Finished: ${task.name}`);
        resolve(task.name);
      }
    }, task.duration);
  });
}
