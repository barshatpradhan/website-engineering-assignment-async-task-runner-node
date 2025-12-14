import fs from "fs/promises";
import { runTaskWithCallback } from "./callbackRunner.js";
import { runTaskWithPromise } from "./promiseRunner.js";
import { runTasksAsync } from "./asyncRunner.js";

// Load tasks safely from JSON file
const taskData = JSON.parse(await fs.readFile("./data/tasks.json", "utf-8"));

// ---------------- CALLBACK DEMO ----------------
console.log("\nCALLBACK VERSION");

runTaskWithCallback(taskData[0], (err, result) => {
  if (err) return console.error("Callback Error:", err.message);
  console.log("Callback Result:", result);
});

// ---------------- PROMISE DEMO ----------------
console.log("\nPROMISE VERSION");

runTaskWithPromise(taskData[1])
  .then(result => console.log("Promise Result:", result))
  .catch(error => console.error("Promise Error:", error.message));

// ---------------- ASYNC / AWAIT DEMO ----------------
setTimeout(() => {
  console.log("\nASYNC / AWAIT VERSION");
  runTasksAsync(taskData);
}, 2000);
