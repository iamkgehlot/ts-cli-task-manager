import { dataArray } from "../db.js";
function customList(statusCheck: string) {
  if (statusCheck === "pending") {
    return dataArray.filter((data) => data.status === "pending");
  } else if (statusCheck === "completed") {
    return dataArray.filter((data) => data.status === "done");
  } else if (statusCheck === "deleted") {
    return dataArray.filter((data) => data.status === "deleted");
  } else {
    return "please enter status as pending | completed | deleted";
  }
}
export { customList };
