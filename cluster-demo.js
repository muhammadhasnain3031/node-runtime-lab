import cluster from "node:cluster";
import os from "node:os";
import http from "node:http";

if (cluster.isPrimary) {
  console.log("Primary Process:", process.pid);

  const cpuCount = os.availableParallelism();

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }
}else {
  console.log("Worker started:", process.pid);

  http.createServer((req, res) => {
    res.setHeader("Connection", "close");
res.end(`Handled by process: ${process.pid}`);
  }).listen(3000);
}