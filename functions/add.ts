import { dataArray, writeFile } from "../db.js";
import { tasks } from "../type.js";
function add(name: string): string {
  const checkId = dataArray.map((data: tasks) => {
    return data.id;
  });
  let id: number;
  if (checkId.length === 0) {
    id = 1;
  } else {
    id = Math.max(...checkId) + 1;
  }
  const newTask: tasks = {
    id: id,
    taskname: name,
    status: "pending",
  };
  dataArray.push(newTask);
  writeFile(dataArray);
  return "data added";
}
export { add };
