import fs from "node:fs";

console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

setImmediate(() => {
  console.log("Immediate");
});

fs.readFile("sample.txt", () => {
  console.log("File Read Complete");

  process.nextTick(() => {
    console.log("Next Tick inside I/O");
  });

  Promise.resolve().then(() => {
    console.log("Promise inside I/O");
  });
});

console.log("End");