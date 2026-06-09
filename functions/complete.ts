import { dataArray, writeFile } from "../db.js";

function complete(id: number) {
  const checkId = dataArray.findIndex((data) => data.id === id);
  if (checkId === -1) {
    return "id not found";
  }
  dataArray[checkId]!.status = "done";
  writeFile(dataArray);
  return "Task status changed";
}
export { complete };
