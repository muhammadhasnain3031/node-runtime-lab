import { exec } from "node:child_process";

console.log("Before command");

exec("node --version", (error, stdout, stderr) => {
  console.log("Command completed");
  console.log(stdout);
});

console.log("After command");