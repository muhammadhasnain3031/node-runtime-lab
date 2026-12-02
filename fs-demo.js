import fs from "node:fs";
// synchoronous file reading

console.log("Before reading");

fs.readFile("sample.txt", "utf8", (error, data) => {
  if (error) {
    console.log(error);
    return;
  }

  console.log("File Data:", data);
});

console.log("After reading");

// asynchoronus file reading

console.log("Before reading");

const data = fs.readFileSync("sample.txt", "utf8");

console.log("File Data:", data);

console.log("After reading");