# Node.js Runtime Lab

A hands-on exploration of Node.js runtime internals, asynchronous execution, event loop, worker threads, thread pool, child processes, and clustering.

## Topics Covered

### 1. Node.js Worker Threads
- CPU-intensive Fibonacci calculation
- Worker and Main Thread communication
- `workerData` and `parentPort`
- Worker message and error events
- Worker termination
- Main thread responsiveness

### 2. Libuv Thread Pool
- `crypto.pbkdf2()` benchmarking
- `UV_THREADPOOL_SIZE` configuration
- Comparing different thread pool sizes
- Parallel task execution with `Promise.all()`

### 3. Event Loop
- Synchronous vs asynchronous execution
- `setTimeout()` and `setImmediate()`
- `process.nextTick()`
- Promise microtasks
- CommonJS vs ES Modules execution context
- I/O callback execution order

### 4. Child Processes
- Executing external commands using `child_process.exec()`
- Handling command output and errors
- Understanding asynchronous callbacks

### 5. File System
- `fs.readFile()`
- `fs.readFileSync()`
- Asynchronous vs synchronous file operations

### 6. Memory Management
- Memory leak demonstration
- Object references and garbage collection
- Inspecting memory using Chrome DevTools

### 7. Cluster Module
- Primary process
- Worker processes
- CPU parallelism
- Multiple HTTP server processes

## Project Files

| File | Purpose |
|---|---|
| `main.js` | Worker Threads demonstration |
| `fibonacci-worker.js` | Fibonacci calculation |
| `thread-pool.js` | PBKDF2 thread pool benchmark |
| `memory-leak.js` | Memory leak demonstration |
| `child-process-demo.js` | Child process experiment |
| `cluster-demo.js` | Node.js Cluster server |
| `fs-demo.js` | File system experiments |
| `event-loop-demo.js` | Event loop experiments |
| `event-loop-commonjs.cjs` | CommonJS microtask ordering |
| `sample.txt` | File reading test data |

## Requirements

- Node.js
- npm
- Visual Studio Code

## Running the Experiments

Run individual files using:

```bash
node main.js
node thread-pool.js
node memory-leak.js
node child-process-demo.js
node cluster-demo.js
node fs-demo.js
node event-loop-demo.js
node event-loop-commonjs.cjs
```

For thread pool benchmarking on Windows PowerShell:

```powershell
$env:UV_THREADPOOL_SIZE=8
node thread-pool.js
```

## Key Learning Outcomes

- Understand Node.js runtime architecture.
- Understand V8, libuv, and the event loop.
- Identify CPU-intensive workloads.
- Use Worker Threads for CPU-heavy JavaScript.
- Execute external programs using Child Processes.
- Understand asynchronous file operations.
- Scale HTTP servers using the Cluster Module.
- Diagnose basic memory leaks.

---

**Learning Project:** AI Engineer 2027 / Node.js Runtime Mastery

**Status:** Practical experiments in progress.