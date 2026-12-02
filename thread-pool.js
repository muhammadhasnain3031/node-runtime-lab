
import { pbkdf2 } from "node:crypto";
import { performance } from "node:perf_hooks";

const TOTAL_TASKS = 8;
const ITERATIONS = 100_000;

function runTask(id) {
  const start = performance.now();

  return new Promise((resolve, reject) => {
    pbkdf2(
      "password",
      "salt",
      ITERATIONS,
      64,
      "sha512",
      (error, key) => {
        if (error) {
          reject(error);
          return;
        }

        const duration = performance.now() - start;

        console.log(`Task ${id}: ${duration.toFixed(0)} ms`);

        resolve();
      }
    );
  });
}

async function main() {
  const start = performance.now();

  const tasks = Array.from(
    { length: TOTAL_TASKS },
    (_, index) => runTask(index + 1)
  );

  await Promise.all(tasks);

  console.log(
    "Total time:",
    (performance.now() - start).toFixed(0),
    "ms"
  );
}

main().catch(console.error);
    