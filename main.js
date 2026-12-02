console.log("Main thread started");

const timer = setInterval(() => {
  console.log("Main thread is working...");
}, 1000);
import { Worker } from "node:worker_threads";

const worker = new Worker(
  new URL("./fibonacci-worker.js", import.meta.url),
  {
    workerData: { number: -5}
  }
);

worker.on("message", (result) => {
  console.log("Fibonacci Result:", result);
  clearInterval(timer);
  worker.terminate()
});

worker.on("error", (error) => {
  console.error("Worker Error:", error.message);
  clearInterval(timer)
  worker.terminate()
});
worker.on("exit", (code) => {
  console.log("Worker exited with code:", code);
});
