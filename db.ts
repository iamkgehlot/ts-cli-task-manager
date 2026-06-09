import fs, { write } from "node:fs";
import path from "node:path";
import { tasks } from "./type.js";

const filePath = path.join("data", "data.json");
function writeFile(arr: tasks[]) {
  fs.writeFileSync(filePath, JSON.stringify(arr, null, 2));
}
let dataArray: tasks[] = [];
try {
  const rawData = fs.readFileSync(filePath, "utf-8");
  dataArray = JSON.parse(rawData);
} catch {
  console.log("no data available, starting fresh");
}
export { writeFile, dataArray };
