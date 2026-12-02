
import { parentPort, workerData } from "node:worker_threads";

function fibonacci(n) {
  if (n <= 1) return n;

  return fibonacci(n - 1) + fibonacci(n - 2);
}
if (workerData.number < 0) {
  throw new Error("Number cannot be negative");
}
const result = fibonacci(workerData.number);

parentPort.postMessage(result);
