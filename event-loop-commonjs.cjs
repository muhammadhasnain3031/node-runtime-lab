process.nextTick(() => {
  console.log("Next Tick 1");
});

process.nextTick(() => {
  console.log("Next Tick 2");
});

Promise.resolve().then(() => {
  console.log("Promise 1");
});

Promise.resolve().then(() => {
  console.log("Promise 2");
});