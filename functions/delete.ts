import { dataArray, writeFile } from "../db.js";
function deleteId(id: number) {
  const checkId = dataArray.findIndex((data) => data.id === id);
  if (checkId === -1) {
    return "no id found";
  }
  dataArray[checkId]!.status = "deleted";
  writeFile(dataArray);
  return "status changed to deleted";
}
export { deleteId };
