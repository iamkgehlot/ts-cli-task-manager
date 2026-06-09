import { dataArray } from "../db.js";
function listAll() {
  console.log(dataArray);
  return "fetched full list successfully";
}
export { listAll };
